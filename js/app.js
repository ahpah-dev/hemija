/* Покретање и навигација */
(function (G) {
  const PM = G.PM; const S = PM.S;
  const NAV = [['learn', '🏠', 'Учи'], ['practice', '🎯', 'Вежбаоница'], ['formulas', '📘', 'Формуле'], ['profile', '👤', 'Профил']];
  PM.tab = 'learn';
  const $ = (id) => document.getElementById(id);

  PM.render = () => {
    PM.checkStreak();
    $('side').innerHTML = `<div class="logo">мола</div>` + NAV.map(([k, ic, t]) => `<button class="nav-item ${PM.tab === k ? 'on' : ''}" data-tab="${k}"><span class="ic">${ic}</span><span class="t">${t}</span></button>`).join('');
    $('tabs').innerHTML = NAV.map(([k, ic, t]) => `<button class="tab ${PM.tab === k ? 'on' : ''}" data-tab="${k}"><span class="ic">${ic}</span>${t}</button>`).join('');
    document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { PM.tab = b.dataset.tab; PM.sfx.tap(); PM.render(); scrollTo({ top: 0 }); });
    const app = $('app'); app.innerHTML = PM['s_' + PM.tab](); PM['b_' + PM.tab] && PM['b_' + PM.tab](app);
    if (PM.tab === 'learn') { const c = app.querySelector('.node.cur'); if (c && !PM._scrolled) { PM._scrolled = 1; setTimeout(() => c.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150); } }
    const tot = PM.totalLessons(), dn = PM.crowns();
    $('right').innerHTML = `<div class="right-card"><div class="topbar-d">${['🔥 ' + S.streak, '⚡ ' + S.xp, '👑 ' + dn].map(x => `<div class="stat">${x}</div>`).join('')}</div></div>
      <div class="right-card"><h4>Мола каже…</h4><div style="width:140px;margin:0 auto">${PM.mascot('happy')}</div><p style="text-align:center">${PM.tip()}</p></div>
      <div class="right-card"><h4>Укупан напредак</h4><div class="progress"><i style="width:${dn / tot * 100}%"></i></div><p style="margin:8px 0 0;color:var(--ink2)">${dn} / ${tot} лекција</p></div>`;
  };
  PM.tip = () => ['Број OH група у бази једнак је наелектрисању метала.', 'Киселински остатак = киселина без водоника.', 'Правило укрштања: наелектрисања постају индекси!', 'Број H₂O у неутрализацији = број H⁺ = број OH⁻.', 'n = m / M и m = n · M – два најважнија израза!', 'Коефицијенти у једначини = односи молова.', '„-аста“ киселина има једно O мање од „-на“.'][new Date().getDate() % 7];

  document.addEventListener('DOMContentLoaded', () => { PM.render(); });
  if (document.readyState !== 'loading') PM.render();
})(globalThis);
