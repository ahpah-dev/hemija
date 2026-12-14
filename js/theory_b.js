/* Теорија: јединице 4–7 (неутрализација, мол, моларна маса, стехиометрија) */
(function (G) {
  const PM = G.PM; const c = PM.c;
  const F = (s) => `<div class="formula">${PM.fmt(s)}</div>`;
  const tip = (s) => `<div class="tip">💡 ${s}</div>`;
  const tbl = PM.tbl;
  const eq = (b, a) => PM.eqStr(PM.reaction(PM.base(b), PM.acid(a)));

  PM.units.push({
    id: 'jednacine', n: 4, icon: '⚖️', color: '#58cc02', grade: 3, title: 'Једначине реакција', sub: 'неутрализација: база + киселина',
    slides: [
      { mood: 'happy', title: 'Неутрализација', html: `<p>Када <b>база</b> реагује са <b>киселином</b>, настају <b>со</b> и <b>вода</b>. То је реакција <b>неутрализације</b>.</p>${F('база + киселина → со + вода')}${F(eq('NaOH', 'HCl'))}` },
      { mood: 'think', title: 'Корак по корак', html: `<div class="steps"><div><b>1</b><span>Напиши формуле базе и киселине.</span></div><div><b>2</b><span>Со: метал из базе + остатак из киселине (укрштање!).</span></div><div><b>3</b><span>Са друге стране увек долази вода ${c('H2O')}.</span></div><div><b>4</b><span>Уједначи: прво метал, па остатак, па H и O.</span></div></div>` },
      { mood: 'cheer', title: 'Пример: Ca(OH)₂ + H₂SO₄', html: `<p>Со: ${c('Ca^2+')} + ${c('SO4^2-')} → ${c('CaSO4')}.</p>${F('Ca(OH)2 + H2SO4 -> CaSO4 + H2O')}<p>Кисеоник и водоник не штимају: лево 4 H, десно 2 H. Ставимо <b>2</b> испред воде:</p>${F(eq('Ca(OH)2', 'H2SO4'))}<p>Провера: Ca 1=1, S 1=1, H 4=4, O 6=6 ✔</p>` },
      { mood: 'think', title: 'Пример: NaOH + H₂SO₄', html: `<p>Со: ${c('Na')} + ${c('SO4')} → ${c('Na2SO4')} – за 2 Na треба <b>2 NaOH</b>.</p>${F(eq('NaOH', 'H2SO4'))}${tip('Правило: број H<sup>+</sup> из киселине мора да буде једнак броју OH<sup>−</sup> из базе. Број молекула воде = тај број.')}` },
      { mood: 'cheer', title: 'Тежи пример: Ca(OH)₂ + H₃PO₄', html: `<p>Со: ${c('Ca3(PO4)2')}. Треба 3 Ca и 2 PO<sub>4</sub>:</p>${F(eq('Ca(OH)2', 'H3PO4'))}<p>Укупно 6 OH<sup>−</sup> и 6 H<sup>+</sup> ⇒ <b>6 H<sub>2</sub>O</b>.</p>${tip('Метод: <b>најмањи заједнички садржалац</b> за број OH и број H. (2 и 3 → 6)')}` },
    ], lessons: 5,
  });

})(globalThis);
