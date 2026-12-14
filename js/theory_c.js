/* Теорија: јединице 5–7 (стехиометрија) – кратко и практично */
(function (G) {
  const PM = G.PM; const c = PM.c; const num = PM.num; const M = PM.mass;
  const F = (s) => `<div class="formula">${PM.fmt(s)}</div>`;
  const RX = (b, a) => PM.reaction(PM.base(b), PM.acid(a));
  const species = (r) => [{ f: r.base.f, co: r.cb }, { f: r.acid.f, co: r.ca }, { f: r.salt.f, co: 1 }, { f: 'H2O', co: r.cw }];
  const SC = ['#1cb0f6', '#ff9600', '#58cc02', '#ce82ff'];
  const chips = (r) => species(r).map((s, i) => `<span class="grp">${Array.from({ length: s.co }, () => `<span class="mchip" style="--c:${SC[i]}">${c(s.f)}</span>`).join('')}</span>${i === 1 ? '<span class="op">→</span>' : i === 0 || i === 2 ? '<span class="op">+</span>' : ''}`).join('');
  const rowTbl = (r, k) => `<div class="tbl-wrap"><table class="tbl eqt2"><tr><th></th>${species(r).map((x, i) => `<th style="background:${SC[i]}">${c(x.f)}</th>`).join('')}</tr><tr><td class="rl">коефицијент</td>${species(r).map(x => `<td>${x.co}</td>`).join('')}</tr><tr><td class="rl">mol</td>${species(r).map(x => `<td><b>${num(x.co * k)}</b></td>`).join('')}</tr></table></div>`;

  // кратко решење (као на табли)
  const solMol = (r, gf, gn, tf) => {
    const s = species(r), g = s.find(x => x.f === gf), t = s.find(x => x.f === tf); const n2 = gn * t.co / g.co;
    return `<div class="sol"><div class="sol-eq">${c(PM.eqStr(r))}</div>
      <div class="sol-line"><span class="lb">коеф.</span> ${c(gf)} : ${c(tf)} = <b>${g.co} : ${t.co}</b></div>
      <div class="sol-line"><span class="lb">n</span> n(${c(tf)}) = ${num(gn)} · ${t.co} / ${g.co} = <u>${num(n2)} mol</u></div></div>`;
  };
  const solMass = (r, gf, gm, tf) => {
    const s = species(r), g = s.find(x => x.f === gf), t = s.find(x => x.f === tf); const n1 = gm / M(gf), n2 = n1 * t.co / g.co;
    return `<div class="sol"><div class="sol-eq">${c(PM.eqStr(r))}</div>
      <div class="sol-line"><span class="lb">① g→mol</span> n(${c(gf)}) = ${num(gm)} / ${num(M(gf))} = <u>${num(n1)} mol</u></div>
      <div class="sol-line"><span class="lb">② mol→mol</span> n(${c(tf)}) = ${num(n1)} · ${t.co} / ${g.co} = <u>${num(n2)} mol</u></div>
      <div class="sol-line"><span class="lb">③ mol→g</span> m(${c(tf)}) = ${num(n2)} · ${num(M(tf))} = <u>${num(n2 * M(tf))} g</u></div></div>`;
  };

  /* ================= 5. Молови ================= */
  PM.units.push({
    id: 'mol', n: 5, icon: '🔢', color: '#ff4b4b', grade: 4, title: 'Стехиометрија: молови', sub: 'само једно правило',
    slides: [
      { mood: 'happy', title: 'Број испред формуле = број mol', html: `<p>Једначина је рецепт. <b>Бројеви испред формула</b> кажу колико mol реагује и настаје:</p><div class="chips">${chips(RX('NaOH', 'H2SO4'))}</div>${rowTbl(RX('NaOH', 'H2SO4'), 1)}<p>Ако узмеш <b>2 пута више</b> – све је 2 пута веће:</p>${rowTbl(RX('NaOH', 'H2SO4'), 2)}` },
      { mood: 'cheer', title: 'Једно правило', html: `<p>Знаш колико има једне супстанце, а тражиш другу? Само <b>пропорција</b>:</p>${F('тражено = дато · коеф(тражено) / коеф(дато)')}<p><b>Пример:</b> 4 mol NaOH, колико mol Na₂SO₄ настаје?</p>${solMol(RX('NaOH', 'H2SO4'), 'NaOH', 4, 'Na2SO4')}<p class="cap">Прво увек провери да је једначина уједначена!</p>` },
    ], lessons: 4,
  });

  /* ================= 6. Моларна маса ================= */
  PM.units.push({
    id: 'molmasa', n: 6, icon: '⚗️', color: '#00cd9c', grade: 5, title: 'Моларна маса', sub: 'g ⇄ mol у два корака',
    slides: [
      { mood: 'happy', title: 'M = збир атомских маса', html: `<p><b>M</b> је колико <b>грама</b> тежи <b>1 mol</b>. Само сабереш Ar свих атома:</p>${F('M(H2SO4) = 2·1 + 32 + 4·16 = 98 g/mol')}${F('M(Ca(OH)2) = 40 + 2·(16 + 1) = 74 g/mol')}<p class="cap">Заграда са индексом множи све унутра.</p>${PM.tbl(['H', 'C', 'N', 'O', 'F', 'Na', 'Mg', 'Al', 'P'], [[1, 12, 14, 16, 19, 23, 24, 27, 31]])}${PM.tbl(['S', 'Cl', 'K', 'Ca', 'Fe', 'Cu', 'Zn', 'Ba'], [['32', '35,5', '39', '40', '56', '64', '65', '137']])}` },
      { mood: 'cheer', title: 'Две формуле – то је све', html: `<div class="trigrid two"><div><b>n = m / M</b><small>из грама у mol</small></div><div><b>m = n · M</b><small>из mol у грам</small></div></div><p><b>Примери:</b></p><div class="sol"><div class="sol-line"><span class="lb">49 g H₂SO₄</span> n = 49 / 98 = <u>0,5 mol</u></div><div class="sol-line"><span class="lb">2 mol NaOH</span> m = 2 · 40 = <u>80 g</u></div></div>${PM.tbl(['m – маса', 'n – количина', 'M – моларна маса'], [['g', 'mol', 'g/mol']])}` },
    ], lessons: 4,
  });

  /* ================= 7. Стехиометрија са масама ================= */
  PM.units.push({
    id: 'stehio', n: 7, icon: '🏆', color: '#ff86d0', grade: 5, title: 'Стехиометрија са масама', sub: 'g → mol → mol → g',
    slides: [
      { mood: 'think', title: 'Увек исти пут', html: `<p>Једначина зна само за молове, зато грамове прво претвориш у mol, па назад:</p><div class="path3"><div class="p3 g">g<small>познато</small></div><i>÷ M</i><div class="p3 n">mol<small>познато</small></div><i>· коеф</i><div class="p3 n">mol<small>тражено</small></div><i>· M</i><div class="p3 g">g<small>тражено</small></div></div><p class="cap">Ако у задатку нема грама – користиш само средњу пропорцију.</p>` },
      { mood: 'cheer', title: 'Пример са табли', html: `<p><b>Задатак:</b> Колико g Na₂SO₄ настаје од 80 g NaOH?</p>${solMass(RX('NaOH', 'H2SO4'), 'NaOH', 80, 'Na2SO4')}<p class="cap">M(NaOH) = 40, M(Na₂SO₄) = 142 g/mol</p>` },
      { mood: 'happy', title: 'Још један (са заградом)', html: `<p><b>Задатак:</b> Колико g HCl је потребно за 37 g Ca(OH)₂?</p>${solMass(RX('Ca(OH)2', 'HCl'), 'Ca(OH)2', 37, 'HCl')}<div class="tip">💡 Не заборави: <b>прво уједначи</b>, па рачунај. Коефицијенте користи само за однос молова – не множи њима грамове!</div>` },
    ], lessons: 5,
  });
})(globalThis);
