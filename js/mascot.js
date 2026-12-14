/* Маскота „Мола“ – анимирана тиквица (Ерленмајерова боца) са наочарима */
(function (G) {
  const PM = G.PM;
  const glass = 'M82 36 L82 86 C82 100 26 150 26 190 C26 206 38 214 54 214 L146 214 C162 214 174 206 174 190 C174 150 118 100 118 86 L118 36 Z';
  const svg = `
<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" class="poli-svg" aria-hidden="true">
  <defs>
    <clipPath id="mClip"><path d="${glass}"/></clipPath>
    <linearGradient id="mGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9fbff"/><stop offset="1" stop-color="#bfeaf7"/></linearGradient>
    <linearGradient id="mLiq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9af05a"/><stop offset="1" stop-color="#4fc20c"/></linearGradient>
  </defs>
  <ellipse class="p-shadow" cx="100" cy="222" rx="58" ry="8" fill="rgba(0,0,0,.14)"/>
  <g class="p-body-all">
    <g class="p-feet"><ellipse cx="70" cy="214" rx="20" ry="9" fill="#ff9600"/><ellipse cx="130" cy="214" rx="20" ry="9" fill="#ff9600"/></g>
    <g class="p-arm p-arm-l"><path d="M44 158 Q18 160 20 186" stroke="#4fc20c" stroke-width="14" stroke-linecap="round" fill="none"/><circle cx="20" cy="188" r="9" fill="#9af05a"/></g>
    <g class="p-arm p-arm-r"><path d="M156 158 Q182 160 180 186" stroke="#4fc20c" stroke-width="14" stroke-linecap="round" fill="none"/><circle cx="180" cy="188" r="9" fill="#9af05a"/></g>
    <path class="p-body" d="${glass}" fill="url(#mGlass)" stroke="#7bcbe0" stroke-width="5" stroke-linejoin="round"/>
    <g clip-path="url(#mClip)">
      <path class="p-liquid" d="M0 120 Q25 112 50 120 T100 120 T150 120 T200 120 L200 230 L0 230 Z" fill="url(#mLiq)"/>
      <circle class="p-bub b1" cx="52" cy="190" r="6" fill="#fff" opacity=".55"/>
      <circle class="p-bub b2" cx="148" cy="196" r="5" fill="#fff" opacity=".55"/>
      <circle class="p-bub b3" cx="128" cy="178" r="3.5" fill="#fff" opacity=".6"/>
      <circle class="p-bub b4" cx="80" cy="205" r="4" fill="#fff" opacity=".5"/>
    </g>
    <path d="M40 160 Q38 182 48 198" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>
    <g class="p-cheeks"><ellipse cx="60" cy="172" rx="11" ry="7" fill="#ff8fb8" opacity=".8"/><ellipse cx="140" cy="172" rx="11" ry="7" fill="#ff8fb8" opacity=".8"/></g>
    <g class="p-eyes">
      <g class="p-eye p-eye-l"><ellipse cx="80" cy="146" rx="16" ry="18" fill="#fff"/><g class="p-pupil"><circle cx="82" cy="148" r="9" fill="#12304a"/><circle cx="86" cy="143" r="3.2" fill="#fff"/></g></g>
      <g class="p-eye p-eye-r"><ellipse cx="120" cy="146" rx="16" ry="18" fill="#fff"/><g class="p-pupil"><circle cx="118" cy="148" r="9" fill="#12304a"/><circle cx="122" cy="143" r="3.2" fill="#fff"/></g></g>
    </g>
    <g class="goggles"><circle cx="80" cy="146" r="21" fill="rgba(255,255,255,.12)" stroke="#33405c" stroke-width="5"/><circle cx="120" cy="146" r="21" fill="rgba(255,255,255,.12)" stroke="#33405c" stroke-width="5"/><path d="M101 146 L99 146" stroke="#33405c" stroke-width="6"/><path d="M59 144 Q46 142 36 148 M141 144 Q154 142 164 148" stroke="#33405c" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g class="p-brows"><path d="M62 118 Q80 110 96 118" stroke="#1d5c0c" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M104 118 Q120 110 138 118" stroke="#1d5c0c" stroke-width="5" stroke-linecap="round" fill="none"/></g>
    <g class="p-mouths">
      <path class="mo mo-idle" d="M86 182 Q100 194 114 182" stroke="#1d5c0c" stroke-width="5" stroke-linecap="round" fill="none"/>
      <g class="mo mo-open"><path d="M82 178 Q100 206 118 178 Z" fill="#14501a"/><path d="M91 192 Q100 185 109 192 Q100 200 91 192Z" fill="#ff7aa8"/></g>
      <path class="mo mo-sad" d="M88 192 Q100 176 112 192" stroke="#1d5c0c" stroke-width="5" stroke-linecap="round" fill="none"/>
      <ellipse class="mo mo-o" cx="100" cy="188" rx="7" ry="9" fill="#14501a"/>
    </g>
    <g class="p-cap">
      <rect x="76" y="20" width="48" height="22" rx="6" fill="#d89b5b"/><rect x="76" y="20" width="48" height="6" rx="3" fill="#eab87c"/>
      <circle class="steam s1" cx="92" cy="12" r="5" fill="#fff" opacity=".7"/><circle class="steam s2" cx="108" cy="8" r="4" fill="#fff" opacity=".6"/>
    </g>
  </g>
  <g class="p-fx p-fx-spark"><path d="M14 52 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#ffc800"/><path d="M178 70 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#ff86d0"/><path d="M166 24 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#1cb0f6"/></g>
  <g class="p-fx p-fx-drop"><path d="M58 140 q-7 12 0 18 q7 -6 0 -18z" fill="#6ec8ff"/></g>
  <g class="p-fx p-fx-think"><circle cx="166" cy="64" r="14" fill="#fff" stroke="#9ed9ec" stroke-width="3"/><text x="166" y="71" text-anchor="middle" font-family="Nunito, Arial" font-weight="900" font-size="20" fill="#2a8fb0">?</text></g>
</svg>`;

  PM.mascot = (mood = 'idle', cls = '') => `<div class="mascot mood-${mood} ${cls}" data-mood="${mood}">${svg}</div>`;
  PM.setMood = (el, mood, ms) => {
    if (!el) return;
    const prev = el.dataset.mood;
    el.classList.remove('mood-' + prev); el.classList.add('mood-' + mood); el.dataset.mood = mood;
    if (ms) { clearTimeout(el._t); el._t = setTimeout(() => { el.classList.remove('mood-' + mood); el.classList.add('mood-' + (el.dataset.base || 'idle')); el.dataset.mood = el.dataset.base || 'idle'; }, ms); }
  };
})(globalThis);
