// ---------- Synchronisation cloud (Firestore) + Google Sign-In ----------
// Deux modes, par ordre de priorité :
//   1. Google Sign-In  → clé Firestore = "g:<uid>", session dans IndexedDB (robuste iOS)
//   2. Code personnel  → clé Firestore = code tapé, stocké en localStorage (rétrocompat)
// En cas de perte de localStorage (iOS efface le stockage des PWA non ouvertes 7+ jours),
// le mode Google permet de récupérer les données d'un seul tap.

import { phrases, meta, storageSet, nowTs, sanitizeState, adoptMerged, flushMeta } from './storage.js';
import { mergePhrases, mergeMeta } from './merge.js';

const firebaseConfig = {
  apiKey: "AIzaSyBXm8d0Q4Y3225jz1h_5GPRoxIbZ6HlvM4",
  authDomain: "jpn101.firebaseapp.com",
  projectId: "jpn101",
  storageBucket: "jpn101.firebasestorage.app",
  messagingSenderId: "236647269316",
  appId: "1:236647269316:web:baefabac32c88c293eda91"
};

const SYNC_CODE_KEY = 'syncCode-v1';
const FIREBASE_APP_SDK = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
const FIRESTORE_SDK   = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
const AUTH_SDK        = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';

let fb          = null;
let fbAuth      = null;   // instance Firebase Auth
let currentUser = null;   // utilisatrice connectée (Google ou anonyme)
let fbReadyPromise = null;
let pushTimer   = null;
let syncReady   = false;
let fbLastError = null;

// ---------- clé du document Firestore ----------
// Google en priorité (uid), sinon code personnel en localStorage.
function getDocKey(){
  if(currentUser && !currentUser.isAnonymous) return 'g:' + currentUser.uid;
  return getSyncCode();
}

export function getSyncCode(){
  try { return (localStorage.getItem(SYNC_CODE_KEY) || '').trim(); } catch(e){ return ''; }
}
export function setSyncCode(code){
  try { localStorage.setItem(SYNC_CODE_KEY, (code||'').trim()); } catch(e){}
}
export function isSyncConfigured(){ return !!getDocKey(); }
export function getCurrentUser(){ return currentUser; }
export function isGoogleUser(){ return !!(currentUser && !currentUser.isAnonymous); }

// ---------- initialisation Firebase (une seule fois) ----------
async function ensureFirebase(){
  if(fbReadyPromise) return fbReadyPromise;
  fbReadyPromise = (async () => {
    try {
      const [
        { initializeApp },
        { getFirestore, doc, getDoc, setDoc, serverTimestamp, runTransaction },
        { getAuth, onAuthStateChanged, signInAnonymously, GoogleAuthProvider,
          signInWithPopup, signInWithRedirect, getRedirectResult, signOut }
      ] = await Promise.all([
        import(FIREBASE_APP_SDK),
        import(FIRESTORE_SDK),
        import(AUTH_SDK)
      ]);

      const app = initializeApp(firebaseConfig);
      const auth = getAuth(app);
      fbAuth = { auth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, signOut };

      // Attend que Firebase restaure la session (IndexedDB) — max 4 s.
      await new Promise(resolve => {
        const timer = setTimeout(() => { resolve(); }, 4000);
        const unsub = onAuthStateChanged(auth, user => {
          currentUser = user;
          clearTimeout(timer);
          unsub();
          resolve();
        });
      });

      // Vérifie un résultat de redirect Google en attente (retour d'iOS Safari).
      try {
        const rr = await getRedirectResult(auth);
        if(rr && rr.user) currentUser = rr.user;
      } catch(e){ /* pas de résultat redirect */ }

      // Si pas d'utilisatrice connue, connexion anonyme (pour les règles Firestore).
      if(!currentUser) {
        const cred = await signInAnonymously(auth);
        currentUser = cred.user;
      }

      const db = getFirestore(app);
      fb = { doc, getDoc, setDoc, serverTimestamp, runTransaction, db };
      return fb;
    } catch(e) {
      console.error('Firebase indisponible :', e);
      fbLastError = (e && e.message) ? e.message : String(e);
      fb = null;
      return null;
    }
  })();
  return fbReadyPromise;
}

// ---------- Connexion Google ----------
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export async function signInWithGoogle(){
  const f = await ensureFirebase();
  if(!f || !fbAuth) return { ok: false, error: 'Firebase non chargé' };
  try {
    setIndicator('syncing');
    const { auth, GoogleAuthProvider, signInWithPopup, signInWithRedirect } = fbAuth;
    const provider = new GoogleAuthProvider();
    if(isIOS){
      // iOS Safari bloque les popups : on utilise un redirect (retour géré dans ensureFirebase).
      await signInWithRedirect(auth, provider);
      return { ok: true, redirecting: true };  // la page va recharger
    }
    const result = await signInWithPopup(auth, provider);
    currentUser = result.user;
    syncReady = true;
    const changed = await pullAndMerge();
    updateSyncIndicator();
    return { ok: true, email: currentUser.email, changed };
  } catch(e) {
    console.error('Google sign-in échoué :', e);
    setIndicator('error', e && e.message);
    return { ok: false, error: e && e.message };
  }
}

// ---------- Déconnexion ----------
export async function signOutGoogle(){
  if(!fbAuth) return;
  try { await fbAuth.signOut(fbAuth.auth); currentUser = null; updateSyncIndicator(); } catch(e){}
}

// ---------- Format Firestore ----------
export function readRemote(d){
  d = d || {};
  if(typeof d.state === 'string'){
    try{ const o = JSON.parse(d.state); return sanitizeState(o.phrases, o.meta); }catch(e){ return { phrases: [], meta: {} }; }
  }
  return sanitizeState(d.phrases, d.meta);
}
export function packState(ph, me){ return { v: 3, state: JSON.stringify({ phrases: ph, meta: me }) }; }
function docRef(f, key){ return f.doc(f.db, 'progress', key); }

// ---------- Indicateur visuel ----------
function setIndicator(state, detail){
  const el = document.getElementById('cloudSyncIndicator');
  if(!el) return;
  const map = {
    unconfigured: ['⚠️ Pas encore configuré', 'cs-warn'],
    syncing:      ['🔄 Synchronisation…',      'cs-syncing'],
    synced:       ['☁️ Synchronisé',            'cs-ok'],
    error:        ['⚠️ Erreur',                 'cs-error'],
  };
  const [label, cls] = map[state] || ['', ''];
  el.textContent = label;
  el.className = 'cloud-sync-indicator ' + cls;
  el.title = detail || '';
  const status = document.getElementById('syncCodeStatus');
  if(status && state === 'error'){
    status.textContent = detail
      ? `⚠️ ${detail}`
      : `⚠️ Vérifie ta connexion et qu'aucun bloqueur de pub ne filtre Google.`;
  }
}
export function updateSyncIndicator(){
  const el = document.getElementById('cloudSyncIndicator');
  if(!el) return;
  if(isGoogleUser()){
    el.textContent = `☁️ ${currentUser.email}`;
    el.className = 'cloud-sync-indicator cs-ok';
    el.title = 'Connecté avec Google — données sauvegardées';
  } else {
    setIndicator(isSyncConfigured() ? 'synced' : 'unconfigured');
  }
  // Boutons Google
  const btnIn  = document.getElementById('googleSignInBtn');
  const btnOut = document.getElementById('googleSignOutBtn');
  const userRow = document.getElementById('googleUserRow');
  if(isGoogleUser()){
    if(btnIn)  btnIn.style.display  = 'none';
    if(btnOut) btnOut.style.display = '';
    if(userRow){ userRow.style.display = ''; userRow.textContent = `✅ Connecté : ${currentUser.email}`; }
  } else {
    if(btnIn)  btnIn.style.display  = '';
    if(btnOut) btnOut.style.display = 'none';
    if(userRow) userRow.style.display = 'none';
  }
}

// ---------- Push ----------
export async function pushToCloud(){
  const key = getDocKey();
  if(!key) return;
  setIndicator('syncing');
  const f = await ensureFirebase();
  if(!f){ setIndicator('error', fbLastError); return; }
  try {
    const ref = docRef(f, key);
    await f.runTransaction(f.db, async t => {
      const snap = await t.get(ref);
      const r = snap.exists() ? readRemote(snap.data()) : { phrases: [], meta: {} };
      const mm = mergeMeta(meta, r.meta);
      t.set(ref, Object.assign(packState(mergePhrases(phrases, r.phrases, mm.deleted), mm), {
        lastModified: meta.lastModified || nowTs(),
        updatedAt: f.serverTimestamp(),
      }));
    });
    setIndicator('synced');
    updateSyncIndicator();
  } catch(e) {
    console.error('Push cloud échoué :', e);
    setIndicator('error', e && e.message);
  }
}

export function schedulePush(){
  if(!isSyncConfigured() || !syncReady) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => { pushToCloud(); }, 1500);
}

// ---------- Pull + fusion au démarrage ----------
function isEmptyLocal(){
  return phrases.length === 0 && !Object.keys(meta.kanjiSrs || {}).length && !(meta.convDone || []).length && !meta.lastStudyDate;
}
async function persistLocal(){
  await storageSet('phrases-v2', JSON.stringify(phrases));
  await storageSet('meta-v2', JSON.stringify(meta));
}

export async function pullAndMerge(){
  const key = getDocKey();
  if(!key) return false;
  setIndicator('syncing');
  const f = await ensureFirebase();
  if(!f){ setIndicator('error', fbLastError); return false; }
  try {
    const snap = await f.getDoc(docRef(f, key));
    const emptyBefore = isEmptyLocal();
    if(!snap.exists()){
      if(!emptyBefore) await pushToCloud();
      else { setIndicator('synced'); updateSyncIndicator(); }
      return 'ok';
    }
    const remote = readRemote(snap.data());
    if(emptyBefore){
      adoptMerged(remote.phrases || [], remote.meta || {});
      await persistLocal();
      setIndicator('synced'); updateSyncIndicator();
      return 'changed';
    }
    const before = JSON.stringify({ p: phrases, m: meta });
    const mergedMeta = mergeMeta(meta, remote.meta);
    const mergedPhrases = mergePhrases(phrases, remote.phrases, mergedMeta.deleted);
    adoptMerged(mergedPhrases, mergedMeta);
    const changedLocal = JSON.stringify({ p: phrases, m: meta }) !== before;
    if(changedLocal) await persistLocal();
    const remoteNow = JSON.stringify({ p: remote.phrases, m: remote.meta });
    if(JSON.stringify({ p: phrases, m: meta }) !== remoteNow) await pushToCloud(); else { setIndicator('synced'); updateSyncIndicator(); }
    return changedLocal ? 'changed' : 'ok';
  } catch(e) {
    console.error('Pull cloud échoué :', e);
    setIndicator('error', e && e.message);
    return false;
  }
}

window.addEventListener('nihongo:changed', schedulePush);

// ---------- Câblage UI ----------
export function initCloudSyncUI(){
  updateSyncIndicator();

  // Google Sign-In
  const btnIn  = document.getElementById('googleSignInBtn');
  const btnOut = document.getElementById('googleSignOutBtn');
  const status = document.getElementById('syncCodeStatus');
  if(btnIn) btnIn.addEventListener('click', async () => {
    btnIn.disabled = true;
    const r = await signInWithGoogle();
    btnIn.disabled = false;
    if(r.ok && status) status.textContent = `Connecté ! Tes données sont synchronisées avec ton compte Google.`;
    else if(!r.ok && status) status.textContent = r.error || 'Connexion impossible.';
    updateSyncIndicator();
    if(r.changed) window.dispatchEvent(new CustomEvent('nihongo:changed'));
  });
  if(btnOut) btnOut.addEventListener('click', async () => {
    await signOutGoogle();
    if(status) status.textContent = 'Déconnecté.';
    updateSyncIndicator();
  });

  // Code personnel (rétrocompat)
  const input = document.getElementById('syncCodeInput');
  const saveBtn = document.getElementById('syncCodeSaveBtn');
  if(input && saveBtn){
    input.value = getSyncCode();
    saveBtn.addEventListener('click', async () => {
      const code = input.value.trim();
      if(!code){ if(status) status.textContent = 'Entre un code non vide.'; return; }
      setSyncCode(code);
      if(status) status.textContent = 'Code enregistré — synchronisation en cours…';
      updateSyncIndicator();
      await pullAndMerge();
      if(status) status.textContent = 'Prêt. Tes appareils avec ce même code resteront synchronisés.';
    });
  }
}

export async function initCloudSync(){
  updateSyncIndicator();
  if(!isSyncConfigured()){
    // Tente quand même de charger Firebase pour détecter une session Google existante.
    const f = await ensureFirebase();
    if(f && isGoogleUser()){
      syncReady = true;
      const ok = await pullAndMerge();
      return ok === 'changed';
    }
    syncReady = true;
    return false;
  }
  const ok = await pullAndMerge();
  syncReady = ok !== false;
  return ok === 'changed';
}

document.addEventListener('visibilitychange', async () => {
  if(document.visibilityState !== 'visible' || !isSyncConfigured() || !syncReady) return;
  await flushMeta();
  const r = await pullAndMerge();
  if(r === 'changed') window.dispatchEvent(new CustomEvent('nihongo:remote-merged'));
});
