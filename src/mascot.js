// Mascotte : Kitsune (renard de Kyoto). SVG inline, 3 humeurs.
export function kitsune(mood = 'neutral', size = 72){
  const eyes = mood === 'happy'
    ? '<path d="M25 37q4-5 8 0M47 37q4-5 8 0" fill="none" stroke="#3a2418" stroke-width="3" stroke-linecap="round"/>'
    : mood === 'sleepy'
      ? '<path d="M25 38h8M47 38h8" stroke="#3a2418" stroke-width="3" stroke-linecap="round"/>'
      : '<circle cx="29" cy="37" r="3.6" fill="#3a2418"/><circle cx="51" cy="37" r="3.6" fill="#3a2418"/><circle cx="30.2" cy="35.8" r="1.1" fill="#fff"/><circle cx="52.2" cy="35.8" r="1.1" fill="#fff"/>';
  const mouth = mood === 'happy'
    ? '<path d="M35 47q5 6 10 0" fill="#c8452a" stroke="#3a2418" stroke-width="2" stroke-linejoin="round"/>'
    : '<path d="M36 47q4 3 8 0" fill="none" stroke="#3a2418" stroke-width="2.4" stroke-linecap="round"/>';
  const zzz = mood === 'sleepy' ? '<text x="58" y="18" font-size="11" font-weight="800" fill="#2c4a7c">z</text><text x="65" y="10" font-size="8" font-weight="800" fill="#2c4a7c">z</text>' : '';
  return `<svg class="kitsune kitsune-${mood}" width="${size}" height="${size}" viewBox="0 0 80 80" role="img" aria-label="Kitsune, ta mascotte">
    <path d="M10 8l17 14-14 20z" fill="#e8742f"/><path d="M70 8L53 22l14 20z" fill="#e8742f"/>
    <path d="M14 14l9 8-8 11z" fill="#3a2418"/><path d="M66 14l-9 8 8 11z" fill="#3a2418"/>
    <path d="M12 38q0-20 28-20t28 20q0 22-28 28Q12 60 12 38z" fill="#f08a3c"/>
    <path d="M12 42q10 6 28 4 18 2 28-4-2 18-28 24Q14 60 12 42z" fill="#fff6e8"/>
    <ellipse cx="40" cy="43" rx="4.6" ry="3.4" fill="#3a2418"/>
    ${eyes}${mouth}
    <circle cx="21" cy="45" r="3.4" fill="#f4a08a" opacity=".55"/><circle cx="59" cy="45" r="3.4" fill="#f4a08a" opacity=".55"/>
    ${zzz}
  </svg>`;
}
