/* Задаци: јединице 4–7 (једначине, молови, моларна маса, стехиометрија) */
(function (G) {
  const PM = G.PM; const { pick, shuffle, R, choice, input, match, uniq, c, num } = PM;
  const L = (l, f) => ({ l, f });
  const AC = PM.ACIDS, BA = PM.BASES;
  const ALL = []; BA.forEach(b => AC.forEach(a => ALL.push(PM.reaction(b, a))));
  const plain = (b) => !b.mn.includes('(');
  const easy = ALL.filter(r => r.cb === 1 && r.ca === 1 && plain(r.base) && r.acid.k <= 2);               // 1:1
  const mid = ALL.filter(r => plain(r.base) && r.cw <= 4 && (r.cb <= 2 && r.ca <= 2));
  const hard = ALL.filter(r => r.cw >= 3 || r.cb > 1 || r.ca > 1);
  const rx = (lv) => pick(lv === 1 ? easy : lv === 2 ? mid : hard);
  const eqParts = (r) => [null, r.base.f, ' + ', null, r.acid.f, ' → ', null, r.salt.f, ' + ', null, 'H2O'];
  const eqAns = (r) => [r.cb, r.ca, 1, r.cw];
  const E = (r) => c(PM.eqStr(r));
  const names = (r) => `${r.base.name} и ${PM.acidName(r.acid)}`;
  const wrongEq = (r) => {
    const co = [r.cb, r.ca, 1, r.cw], fs = [r.base.f, r.acid.f, r.salt.f, 'H2O'], out = new Set([PM.eqStr(r)]), res = [];
    for (let t = 0; t < 60 && res.length < 3; t++) {
      const x = co.slice(); const i = R(0, 3); x[i] = Math.max(1, x[i] + pick([-1, 1, 2])); if (R(0, 2) === 0) x[3] = pick([1, 2, 3, 4, 6]);
      const s = fs.map((f, j) => (x[j] === 1 ? '' : x[j]) + f); const str = `${s[0]} + ${s[1]} -> ${s[2]} + ${s[3]}`;
      if (!out.has(str)) { out.add(str); res.push(str); }
    }
    return res;
  };
  const sumCo = (r) => r.cb + r.ca + 1 + r.cw;

  /* ---------- 4. Једначине неутрализације ---------- */
  PM.gen.jednacine = [
    L(1, () => PM.choiceRaw('Шта настаје када <b>база</b> реагује са <b>киселином</b>?', 'со и вода', ['со и водоник', 'оксид и вода', 'нова база и киселина'], 'Неутрализација: база + киселина → со + вода.')),
    L(1, () => { const r = rx(1); return choice(`Која со настаје у реакцији ${names(r)}?`, r.salt.f, uniq(shuffle(ALL.map(x => x.salt.f)).filter(f => f !== r.salt.f), 3), `Метал из базе + остатак из киселине = ${c(r.salt.f)}.`); }),
    L(1, () => { const r = rx(1); return PM.coef(`Уједначи једначину реакције:`, eqParts(r), eqAns(r), `Уједначено: ${E(r)}`); }),
    L(1, () => { const r = rx(1); return input(`Напиши формулу соли која настаје у реакцији ${names(r)}.`, r.salt.f, 'chem', `${c(r.base.ion)} + ${c(PM.resIon(r.acid))} ⇒ ${c(r.salt.f)}.`); }),
    L(1, () => { const r = rx(1); return PM.choiceRaw('Која једначина је <b>тачно</b> уједначена?', E(r), wrongEq(r).map(c), 'Провери да ли сваког атома има исто лево и десно.'); }),
    L(2, () => { const r = rx(2); return PM.coef(`Уједначи једначину:<br>${c(r.base.f + ' + ' + r.acid.f + ' -> ' + r.salt.f + ' + H2O')}`, eqParts(r), eqAns(r), `Уједначено: ${E(r)}`); }),
    L(2, () => { const r = rx(2); return input(`Колико молекула воде настаје у реакцији ${names(r)} (у уједначеној једначини)?`, r.cw, 'num', `Број H<sub>2</sub>O једнак је броју H<sup>+</sup> (= броју OH<sup>−</sup>): ${r.cw}.`); }),
    L(2, () => { const r = rx(2); return input(`Напиши формулу соли која настаје: ${c(r.base.f)} + ${c(r.acid.f)} → ? + ${c('H2O')}`, r.salt.f, 'chem', `${c(r.salt.f)} (${r.salt.name}).`); }),
    L(2, () => { const rows = shuffle(uniqBy(mid.concat(easy), x => x.salt.f)).slice(0, 4); return PM.matchRaw('Повежи реактанте са сољу која настаје.', rows.map(r => [c(r.base.f + ' + ' + r.acid.f), c(r.salt.f)]), 'Метал из базе + остатак из киселине.'); }),
    L(2, () => { const r = rx(2); return PM.choiceRaw(`Који је коефицијент испред ${c(r.base.f)} у уједначеној једначини ${c(r.base.f + ' + ' + r.acid.f + ' -> ' + r.salt.f + ' + H2O')}?`, String(r.cb), shuffle(['1', '2', '3', '4', '6'].filter(x => x !== String(r.cb))).slice(0, 3), `Уједначено: ${E(r)}`); }),
    L(3, () => { const r = rx(3); return PM.coef(`Уједначи једначину:<br>${c(r.base.f + ' + ' + r.acid.f + ' -> ' + r.salt.f + ' + H2O')}`, eqParts(r), eqAns(r), `Уједначено: ${E(r)}`); }),
    L(3, () => { const r = rx(3); return input(`Допуни реакцију: ${c(r.base.f)} + ${c(r.acid.f)} → ? + ${c('H2O')}. Напиши формулу соли.`, r.salt.f, 'chem', `${c(r.base.ion)} + ${c(PM.resIon(r.acid))} ⇒ ${c(r.salt.f)}.`); }),
    L(3, () => { const r = rx(3); return input(`Колики је <b>збир коефицијената</b> у уједначеној једначини реакције ${names(r)}?`, sumCo(r), 'num', `Једначина: ${E(r)} ⇒ ${r.cb} + ${r.ca} + 1 + ${r.cw} = ${sumCo(r)}.`); }),
    L(3, () => { const r = rx(3); return PM.choiceRaw(`Која једначина је тачна за реакцију ${names(r)}?`, E(r), wrongEq(r).map(c), 'Провери метал, остатак, па H и O.'); }),
  ];
  function uniqBy(arr, f) { const s = new Set(); return arr.filter(x => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); }

  /* ---------- 5. Стехиометрија са молима ---------- */
  const sp = (r) => [{ f: r.base.f, co: r.cb, role: 'r' }, { f: r.acid.f, co: r.ca, role: 'r' }, { f: r.salt.f, co: 1, role: 'p' }, { f: 'H2O', co: r.cw, role: 'p' }];
  const KS = { 1: [1, 2, 3, 4, 5], 2: [0.5, 1, 2, 2.5, 3, 4], 3: [0.25, 0.5, 1.5, 2.5, 0.1, 3, 0.2] };
  // ако `asMass` - задатак са масама
  const molTask = (lv) => {
    const r = rx(lv === 1 ? 1 : lv === 2 ? 2 : 3); const s = sp(r);
    const g = pick(s.filter(x => x.f !== 'H2O')), t = pick(s.filter(x => x !== g));
    const k = pick(KS[lv]);
    const n1 = +(g.co * k).toFixed(4), n2 = +(t.co * k).toFixed(4);
    const given = g.role === 'r' ? `Реагује ${num(n1)} mol ${c(g.f)}.` : `Настаје ${num(n1)} mol ${c(g.f)}.`;
    const ask = t.role === 'r' ? `Колико mol ${c(t.f)} је потребно?` : `Колико mol ${c(t.f)} настаје?`;
    return { r, g, t, n1, n2, q: `Дата је једначина:<br><b>${E(r)}</b><br>${given} ${ask}`, ex: `n(${t.f}) = ${num(n1)} · ${t.co}/${g.co} = ${num(n2)} mol.` };
  };
  const molDistract = (n2) => uniq([n2 * 2, n2 / 2, n2 + 1, n2 + 0.5, n2 * 3, Math.max(0.1, n2 - 1)].filter(x => x > 0 && Math.abs(x - n2) > 1e-9 && x === Math.round(x * 100) / 100).map(x => String(x)), 3);
  const molChoice = (lv) => { const m = molTask(lv); return PM.choiceRaw(m.q, num(m.n2), molDistract(m.n2).map(num), m.ex); };
  const molInput = (lv) => { const m = molTask(lv); return input(m.q, m.n2, 'num', m.ex.replace(/\./g, ',')); };
  PM.gen.mol = [
    L(1, () => molChoice(1)), L(1, () => molInput(1)),
    L(1, () => { const r = rx(1); return PM.choiceRaw(`У једначини ${E(r)} у ком односу реагују <b>база</b> и <b>киселина</b>?`, `${r.cb} : ${r.ca}`, uniq(['1 : 1', '1 : 2', '2 : 1', '2 : 3', '3 : 2', '1 : 3'].filter(x => x !== `${r.cb} : ${r.ca}`), 3), 'Однос молова = однос коефицијената.'); }),
    L(1, () => { const r = rx(1); return input(`${E(r)}<br>Колико mol воде настаје из <b>1 mol</b> ${c(r.base.f)}?`, r.cw / r.cb, 'num', `Коефицијенти: ${r.cb} ${c(r.base.f)} → ${r.cw} H₂O.`); }),
    L(2, () => molInput(2)), L(2, () => molChoice(2)),
    L(2, () => { const r = rx(2); const k = pick([2, 4, 5, 3]); return input(`${E(r)}<br>Колико mol соли ${c(r.salt.f)} настаје од <b>${r.cb * k} mol</b> ${c(r.base.f)}?`, k, 'num', `${r.cb} mol базе → 1 mol соли, па ${r.cb * k} mol → ${k} mol.`); }),
    L(2, () => { const r = rx(2); const k = pick([2, 3, 4]); return input(`${E(r)}<br>Колико mol киселине ${c(r.acid.f)} је потребно за потпуну реакцију са <b>${r.cb * k} mol</b> ${c(r.base.f)}?`, r.ca * k, 'num', `n(киселине) = ${r.cb * k} · ${r.ca}/${r.cb} = ${r.ca * k} mol.`); }),
    L(3, () => molInput(3)), L(3, () => molInput(3)),
    L(3, () => molChoice(3)),
    L(3, () => { const r = rx(3); const k = pick([0.5, 1.5, 2, 2.5]); return input(`${E(r)}<br>Колико mol воде настаје када реагује <b>${num(r.ca * k)} mol</b> киселине ${c(r.acid.f)}?`, r.cw * k, 'num', `n(H₂O) = ${num(r.ca * k)} · ${r.cw}/${r.ca} = ${num(r.cw * k)} mol.`); }),
  ];

  /* ---------- 6. Моларна маса ---------- */
  const arLine = (f) => 'Ar: ' + Object.keys(PM.atoms(f)).map(e => `${e} = ${num(PM.AR[e])}`).join(', ');
  const FS = { s: ['H2O', 'HCl', 'NaOH', 'KOH', 'HNO3', 'H2SO4', 'H3PO4', 'H2CO3', 'HBr', 'LiOH', 'HF'], m: ['Ca(OH)2', 'Mg(OH)2', 'NaCl', 'Na2SO4', 'CaCO3', 'KNO3', 'CaSO4', 'Zn(OH)2', 'BaCl2', 'Na3PO4', 'MgCl2'], h: ['Al(OH)3', 'Ba(OH)2', 'Cu(OH)2', 'Fe(OH)3', 'Ca3(PO4)2', 'Al2(SO4)3', 'Fe2(SO4)3', 'Mg(NO3)2', 'Ca(NO3)2', 'Al(NO3)3', 'AlPO4'] };
  const M = (f) => PM.mass(f);
  const nOpts = [0.5, 1, 2, 3, 4, 5, 0.25, 1.5, 2.5, 0.1, 0.2];
  const niceMass = (f, ns) => { const o = ns.filter(n => Math.abs(n * M(f) * 100 - Math.round(n * M(f) * 100)) < 1e-6 && n * M(f) >= 1 || false); return o.length ? o : [1, 2]; };
  const molDist = (v) => uniq([v + 2, v - 2, v * 2, v / 2, v + 1, v + 10].filter(x => x > 0 && Math.abs(x - v) > 1e-9 && Math.abs(x * 100 - Math.round(x * 100)) < 1e-6).map(x => num(x) + ' g/mol'), 3);
  PM.gen.molmasa = [
    L(1, () => { const f = pick(FS.s); return input(`Израчунај моларну масу ${c(f)} (у g/mol).<br><small>${arLine(f)}</small>`, M(f), 'num', `M(${c(f)}) = ${Object.entries(PM.atoms(f)).map(([e, k]) => (k > 1 ? k + '·' : '') + num(PM.AR[e])).join(' + ')} = ${num(M(f))} g/mol.`); }),
    L(1, () => { const f = pick(FS.s); const v = M(f); return PM.choiceRaw(`Колика је моларна маса ${c(f)}?<br><small>${arLine(f)}</small>`, num(v) + ' g/mol', molDist(v), `M(${c(f)}) = ${num(v)} g/mol.`); }),
    L(1, () => { const f = pick(FS.s.filter(x => x !== 'H2O')); const n = pick(niceMass(f, [1, 2, 0.5])); return input(`Колика је маса <b>${num(n)} mol</b> ${c(f)}? Упиши у g.<br><small>${arLine(f)}</small>`, n * M(f), 'num', `M = ${num(M(f))} g/mol ⇒ m = ${num(n)} · ${num(M(f))} = ${num(n * M(f))} g.`); }),
    L(1, () => { const f = pick(FS.s); const n = pick([1, 2, 0.5]); const v = n * M(f); return input(`Колико mol има у <b>${num(v)} g</b> ${c(f)}?<br><small>${arLine(f)}</small>`, n, 'num', `n = m / M = ${num(v)} / ${num(M(f))} = ${num(n)} mol.`); }),
    L(2, () => { const f = pick(FS.m); return input(`Израчунај моларну масу ${c(f)} (у g/mol).<br><small>${arLine(f)}</small>`, M(f), 'num', `M(${c(f)}) = ${Object.entries(PM.atoms(f)).map(([e, k]) => (k > 1 ? k + '·' : '') + num(PM.AR[e])).join(' + ')} = ${num(M(f))} g/mol.`); }),
    L(2, () => { const f = pick(FS.m); const n = pick(niceMass(f, [0.5, 1, 2, 3, 0.25])); return input(`Колика је маса <b>${num(n)} mol</b> ${c(f)}? Упиши у g.<br><small>${arLine(f)}</small>`, n * M(f), 'num', `m = n · M = ${num(n)} · ${num(M(f))} = ${num(n * M(f))} g.`); }),
    L(2, () => { const f = pick(FS.m); const n = pick([0.5, 1, 2, 3, 0.25]); const v = n * M(f); return input(`Колико mol има у <b>${num(v)} g</b> ${c(f)}?<br><small>${arLine(f)}</small>`, n, 'num', `n = m / M = ${num(v)} / ${num(M(f))} = ${num(n)} mol.`); }),
    L(2, () => { const rows = uniq(shuffle(FS.s.concat(FS.m)).filter((f, i, a) => a.findIndex(g => M(g) === M(f)) === i), 4); return PM.matchRaw('Повежи супстанцу са њеном моларном масом (g/mol).', rows.map(f => [c(f), num(M(f))]), 'Саберемо атомске масе свих атома у формули.'); }),
    L(2, () => PM.choiceRaw('Којом формулом рачунамо масу ако знамо количину супстанце?', 'm = n · M', ['m = n / M', 'm = M / n', 'm = n + M'], 'm = n · M, а n = m / M.')),
    L(3, () => { const f = pick(FS.h); return input(`Израчунај моларну масу ${c(f)} (у g/mol).<br><small>${arLine(f)}</small>`, M(f), 'num', `M(${c(f)}) = ${Object.entries(PM.atoms(f)).map(([e, k]) => (k > 1 ? k + '·' : '') + num(PM.AR[e])).join(' + ')} = ${num(M(f))} g/mol.`); }),
    L(3, () => { const f = pick(FS.h); const n = pick(niceMass(f, [0.5, 1, 2, 0.25, 3])); return input(`Колика је маса <b>${num(n)} mol</b> ${c(f)}? Упиши у g.<br><small>${arLine(f)}</small>`, n * M(f), 'num', `m = n · M = ${num(n)} · ${num(M(f))} = ${num(n * M(f))} g.`); }),
    L(3, () => { const f = pick(FS.h); const n = pick([0.5, 1, 2, 3, 0.25]); const v = n * M(f); return input(`Колико mol има у <b>${num(v)} g</b> ${c(f)}?<br><small>${arLine(f)}</small>`, n, 'num', `n = m / M = ${num(v)} / ${num(M(f))} = ${num(n)} mol.`); }),
    L(3, () => { const f = pick(FS.h.concat(FS.m)); const v = M(f); return PM.choiceRaw(`Колика је моларна маса ${c(f)}?<br><small>${arLine(f)}</small>`, num(v) + ' g/mol', molDist(v), `M(${c(f)}) = ${num(v)} g/mol.`); }),
  ];

  /* ---------- 7. Стехиометрија са масама ---------- */
  const niceNum = (x) => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 && x > 0 && x < 1000;
  const massTask = (lv) => {
    for (let t = 0; t < 80; t++) {
      const r = rx(lv === 1 ? 1 : lv === 2 ? 2 : 3); const s = sp(r);
      const g = pick(s.filter(x => x.f !== 'H2O')), tg = pick(s.filter(x => x !== g && x.f !== 'H2O'));
      const k = pick(lv === 1 ? [1, 2, 0.5] : [0.5, 1, 2, 3, 0.25, 1.5]);
      const n1 = g.co * k, n2 = tg.co * k, m1 = n1 * M(g.f), m2 = n2 * M(tg.f);
      if (!niceNum(m1) || !niceNum(m2)) continue;
      const give = g.role === 'r' ? `Реагује <b>${num(m1)} g</b> ${c(g.f)}.` : `Настаје <b>${num(m1)} g</b> ${c(g.f)}.`;
      const ask = tg.role === 'r' ? `Колико g ${c(tg.f)} је потребно?` : `Колико g ${c(tg.f)} настаје?`;
      const ex = `M(${c(g.f)}) = ${num(M(g.f))} ⇒ n = ${num(m1)}/${num(M(g.f))} = ${num(n1)} mol; n(${c(tg.f)}) = ${num(n2)} mol; m = ${num(n2)} · ${num(M(tg.f))} = ${num(m2)} g.`;
      return { r, g, tg, m1, m2, n1, n2, give, ask, ex, ar: arLine2([g.f, tg.f]) };
    }
    return massTask(1);
  };
  const arLine2 = (fs) => { const o = new Set(); fs.forEach(f => Object.keys(PM.atoms(f)).forEach(e => o.add(e))); return 'Ar: ' + [...o].map(e => `${e} = ${num(PM.AR[e])}`).join(', '); };
  const massMolTask = () => {   // маса → mol
    for (let t = 0; t < 80; t++) {
      const r = rx(2); const s = sp(r); const g = pick(s.filter(x => x.f !== 'H2O')), tg = pick(s.filter(x => x !== g));
      const k = pick([0.5, 1, 2, 3]); const n1 = g.co * k, n2 = tg.co * k, m1 = n1 * M(g.f); if (!niceNum(m1)) continue;
      const give = g.role === 'r' ? `Реагује <b>${num(m1)} g</b> ${c(g.f)}.` : `Настаје <b>${num(m1)} g</b> ${c(g.f)}.`;
      const ask = tg.role === 'r' ? `Колико mol ${c(tg.f)} је потребно?` : `Колико mol ${c(tg.f)} настаје?`;
      return { r, n2, give, ask, ex: `n(${c(g.f)}) = ${num(m1)}/${num(M(g.f))} = ${num(n1)} mol ⇒ n(${c(tg.f)}) = ${num(n2)} mol.`, ar: arLine2([g.f]) };
    }
    return massMolTask();
  };
  const molMassTask = () => {   // mol → g
    for (let t = 0; t < 80; t++) {
      const r = rx(2); const s = sp(r); const g = pick(s.filter(x => x.f !== 'H2O')), tg = pick(s.filter(x => x !== g && x.f !== 'H2O'));
      const k = pick([0.5, 1, 2, 3]); const n1 = g.co * k, n2 = tg.co * k, m2 = n2 * M(tg.f); if (!niceNum(m2)) continue;
      const give = g.role === 'r' ? `Реагује <b>${num(n1)} mol</b> ${c(g.f)}.` : `Настаје <b>${num(n1)} mol</b> ${c(g.f)}.`;
      const ask = tg.role === 'r' ? `Колико g ${c(tg.f)} је потребно?` : `Колико g ${c(tg.f)} настаје?`;
      return { r, m2, give, ask, ex: `n(${c(tg.f)}) = ${num(n2)} mol ⇒ m = ${num(n2)} · ${num(M(tg.f))} = ${num(m2)} g.`, ar: arLine2([tg.f]) };
    }
    return molMassTask();
  };
  const massDist = (v) => uniq([v * 2, v / 2, v + 10, v - 10, v * 3, v + 20].filter(x => x > 0 && Math.abs(x - v) > 1e-9 && niceNum(x)).map(num), 3);
  const mtI = (lv) => { const m = massTask(lv); return input(`${E(m.r)}<br>${m.give} ${m.ask}<br><small>${m.ar}</small>`, m.m2, 'num', m.ex); };
  const mtC = (lv) => { const m = massTask(lv); return PM.choiceRaw(`${E(m.r)}<br>${m.give} ${m.ask}<br><small>${m.ar}</small>`, num(m.m2) + ' g', massDist(m.m2).map(x => x + ' g'), m.ex); };
  PM.gen.stehio = [
    L(1, () => { const m = molMassTask(); return input(`${E(m.r)}<br>${m.give} ${m.ask}<br><small>${m.ar}</small>`, m.m2, 'num', m.ex); }),
    L(1, () => { const m = massMolTask(); return input(`${E(m.r)}<br>${m.give} ${m.ask}<br><small>${m.ar}</small>`, m.n2, 'num', m.ex); }),
    L(1, () => PM.choiceRaw('Правилан редослед корака у стехиометријском задатку је:', 'једначина → маса у молове → однос молова → молови у масу', ['молови у масу → једначина → однос молова', 'однос молова → једначина → маса у молове', 'маса у молове → молови у масу → једначина'], 'Прво уједначи једначину, па рачунај.')),
    L(1, () => mtI(1)),
    L(2, () => mtI(2)), L(2, () => mtC(2)),
    L(2, () => { const m = massMolTask(); return input(`${E(m.r)}<br>${m.give} ${m.ask}<br><small>${m.ar}</small>`, m.n2, 'num', m.ex); }),
    L(2, () => { const m = molMassTask(); return input(`${E(m.r)}<br>${m.give} ${m.ask}<br><small>${m.ar}</small>`, m.m2, 'num', m.ex); }),
    L(3, () => mtI(3)), L(3, () => mtI(3)), L(3, () => mtC(3)),
    L(3, () => mtI(2)),
  ];
})(globalThis);
