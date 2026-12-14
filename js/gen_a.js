/* Задаци: јединице 1–3 (киселине, базе, соли) */
(function (G) {
  const PM = G.PM; const { pick, shuffle, R, choice, input, match, uniq, fmt, c } = PM;
  const L = (l, f) => ({ l, f });
  const AC = PM.ACIDS, BA = PM.BASES;
  const others = (arr, x, n) => shuffle(arr.filter(y => y !== x)).slice(0, n);
  const fix = (arr, ans, pool, n = 3) => { const s = uniq(arr.filter(v => v !== ans), n); for (const p of shuffle(pool)) { if (s.length >= n) break; if (p !== ans && !s.includes(p)) s.push(p); } return s; };

  /* ---------- 1. Киселине ---------- */
  const simpleAcids = AC.filter(a => ['HCl', 'HF', 'HBr', 'H2S', 'HNO3', 'H2SO4', 'H2CO3', 'H3PO4'].includes(a.f));
  PM.gen.kiseline = [
    L(1, () => { const a = pick(simpleAcids); return choice(`Која је формула <b>${PM.acidName(a)}</b>?`, a.f, others(simpleAcids.map(x => x.f), a.f, 3), `${PM.acidName(a)} има формулу ${c(a.f)}.`); }),
    L(1, () => { const a = pick(simpleAcids); return PM.choiceRaw(`Како се зове киселина ${c(a.f)}?`, PM.acidName(a), others(simpleAcids.map(PM.acidName), PM.acidName(a), 3), `${c(a.f)} је ${PM.acidName(a)}.`); }),
    L(1, () => { const a = pick(simpleAcids); return input(`Напиши формулу: <b>${PM.acidName(a)}</b>.`, a.f, 'chem', `${PM.acidName(a)} = ${c(a.f)}.`); }),
    L(1, () => { const rows = shuffle(simpleAcids).slice(0, 4); return PM.matchRaw('Повежи формулу киселине са њеним називом.', rows.map(a => [c(a.f), PM.acidName(a)]), 'Погледај завршетак назива: -оводонична, -на, -аста.'); }),
    L(1, () => { const a = pick(AC.filter(x => x.k > 1 || x.f === 'HCl')); return choice(`Колико атома водоника има у молекулу ${c(a.f)}?`, String(a.k), others(['1', '2', '3', '4'], String(a.k), 3), 'Број H у киселини једнак је наелектрисању остатка.'); }),
    L(2, () => { const a = pick(AC); return input(`Напиши формулу киселине: <b>${PM.acidName(a)}</b>.`, a.f, 'chem', `${PM.acidName(a)} = ${c(a.f)}.`); }),
    L(2, () => { const a = pick(AC); return PM.choiceRaw(`Који је киселински остатак киселине ${c(a.f)}?`, c(PM.resIon(a)), others(AC.map(x => c(PM.resIon(x))), c(PM.resIon(a)), 3), `${c(a.f)} − ${a.k}H = ${c(PM.resIon(a))} (${a.rn}).`); }),
    L(2, () => { const rows = shuffle(AC).slice(0, 4); return PM.matchRaw('Повежи киселину са њеним киселинским остатком.', rows.map(a => [c(a.f), c(PM.resIon(a))]), 'Остатак је киселина без водоника; наелектрисање = број одузетих H.'); }),
    L(2, () => { const a = pick(AC); return PM.choiceRaw(`Од које киселине је остатак ${c(PM.resIon(a))}?`, PM.acidName(a), others(AC.map(PM.acidName), PM.acidName(a), 3), `Остатак ${c(PM.resIon(a))} (${a.rn}) потиче од киселине ${c(a.f)}.`); }),
    L(2, () => { const pairs = [['H2SO4', 'H2SO3'], ['HNO3', 'HNO2']]; const [x, y] = pick(pairs); return PM.choiceRaw(`Која формула је <b>${PM.acidName(PM.acid(y))}</b>?`, c(y), [c(x), c('H2S'), c('HCl')], '„-аста“ киселина има један кисеоник мање од „-на“ киселине.'); }),
    L(3, () => { const a = pick(AC); return input(`Напиши формулу киселине чији је остатак <b>${a.rn}</b> (${c(PM.resIon(a))}).`, a.f, 'chem', `Додај остатку ${a.k} H: ${c(a.f)}.`); }),
    L(3, () => { const a = pick(AC); return PM.choiceRaw(`Како се зове остатак киселине ${c(a.f)}?`, a.rn, others(AC.map(x => x.rn), a.rn, 3), `${PM.acidName(a)} даје ${a.rn}.`); }),
    L(3, () => { const rows = shuffle(AC).slice(0, 5); return PM.matchRaw('Повежи киселину са називом њеног остатка.', rows.map(a => [c(a.f), a.rn]), 'сумпорна→сулфат, сумпораста→сулфит, угљена→карбонат, азотна→нитрат, фосфорна→фосфат.'); }),
    L(3, () => { const a = pick(AC.filter(x => x.k > 1)); return PM.choiceRaw(`Колико је наелектрисање киселинског остатка киселине ${c(a.f)}?`, `${a.k}−`, ['1−', '2−', '3−', '4−'].filter(x => x !== `${a.k}−`).slice(0, 3), `Остатак има онолико негативних наелектрисања колико је H одузето: ${a.k}.`); }),
    L(3, () => { const a = pick(AC); return PM.choiceRaw(`Која од понуђених формула <b>није</b> киселина?`, c(pick(['NaOH', 'NaCl', 'Ca(OH)2', 'KNO3'])), shuffle(AC).slice(0, 3).map(x => c(x.f)), 'Киселина почиње водоником (H), а база садржи OH, со – метал и остатак.'); }),
  ];

  /* ---------- 2. Базе ---------- */
  const wrongBase = (b) => {
    const w = b.z > 1 ? [b.m + 'OH' + b.z, b.m + '(OH)', b.m + '(OH)' + (b.z + 1), b.m + 'OH', b.m + 'O' + b.z] : [b.m + '(OH)2', b.m + 'OH2', b.m + 'O', b.m + 'H'];
    return uniq(w.filter(x => x !== b.f), 3);
  };
  const baseName = (b) => b.name;
  const bPool = BA.filter(b => !(b.mn.includes('(')));
  PM.gen.baze = [
    L(1, () => { const b = pick(bPool); return choice(`Која је формула базе <b>${baseName(b)}</b>?`, b.f, wrongBase(b), `Метал ${b.m} има наелектрисање ${b.z}+, па база има ${b.z} OH групу(е): ${c(b.f)}.`); }),
    L(1, () => { const b = pick(bPool); return PM.choiceRaw(`Како се зове база ${c(b.f)}?`, baseName(b), others(bPool.map(baseName), baseName(b), 3), `${c(b.f)} је ${baseName(b)}.`); }),
    L(1, () => { const b = pick(BA.filter(x => x.z <= 2 && !x.mn.includes('('))); return input(`Напиши формулу: <b>${baseName(b)}</b>.`, b.f, 'chem', `${baseName(b)} = ${c(b.f)}.`); }),
    L(1, () => { const rows = shuffle(bPool).slice(0, 4); return PM.matchRaw('Повежи формулу базе са називом.', rows.map(b => [c(b.f), baseName(b)]), 'Назив базе: метал-хидроксид.'); }),
    L(1, () => { const b = pick(BA.filter(x => !x.mn.includes('('))); return choice(`Колико OH група има база ${c(b.f)}?`, String(b.z), others(['1', '2', '3', '4'], String(b.z), 3), `Број OH група једнак је наелектрисању метала (${b.z}).`); }),
    L(2, () => { const b = pick(BA.filter(x => x.z >= 2)); return input(`Напиши формулу базе: <b>${baseName(b)}</b>.`, b.f, 'chem', `${b.m} има наелектрисање ${b.z}+ ⇒ ${c(b.f)}.`); }),
    L(2, () => { const b = pick(BA); return PM.choiceRaw(`Које је наелектрисање метала у бази ${c(b.f)}?`, b.z + '+', others(['1+', '2+', '3+', '4+'], b.z + '+', 3), `Колико OH група, толико је наелектрисање метала.`); }),
    L(2, () => { const b = pick(BA); return PM.choiceRaw(`Која база садржи катјон ${c(b.ion)}?`, c(b.f), others(BA.filter(x => x.ion !== b.ion).map(x => c(x.f)), '', 3), `Катјон ${c(b.ion)} и OH⁻ дају ${c(b.f)}.`); }),
    L(2, () => { const rows = shuffle(BA).slice(0, 5); return PM.matchRaw('Повежи базе са називима.', rows.map(b => [c(b.f), baseName(b)]), 'Римски број показује наелектрисање гвожђа/бакра.'); }),
    L(3, () => { const b = pick(BA); return input(`Напиши формулу: <b>${baseName(b)}</b>.`, b.f, 'chem', `${baseName(b)} = ${c(b.f)}.`); }),
    L(3, () => { const b = pick(BA.filter(x => x.z >= 2)); const w = wrongBase(b); return PM.choiceRaw(`Која формула је <b>погрешно</b> написана?`, c(w[0]), uniq([c(b.f), ...shuffle(BA).filter(x => x.f !== b.f).map(x => c(x.f))], 3), `Када има више OH група, пишемо заграду: ${c(b.f)}.`); }),
    L(3, () => { const rows = shuffle(BA.filter(x => x.m === 'Fe' || x.m === 'Cu' || x.m === 'Al' || x.z === 1)).slice(0, 4); return PM.matchRaw('Повежи базу са називом.', rows.map(b => [c(b.f), baseName(b)]), 'Гвожђе(II) → 2 OH, гвожђе(III) → 3 OH.'); }),
    L(3, () => { const b = pick(BA.filter(x => x.m === 'Fe' || x.m === 'Cu')); return choice(`Која је формула базе <b>${baseName(b)}</b>?`, b.f, fix([b.m + 'OH', b.m + '(OH)' + (b.z === 2 ? 3 : 2), b.m + 'OH' + b.z, 'Fe(OH)2', 'Cu(OH)2', 'Fe(OH)3'], b.f, ['Al(OH)3', 'Zn(OH)2']), `Римски број = наелектрисање ⇒ ${b.z} OH групе.`); }),
  ];

  /* ---------- 3. Соли ---------- */
  const combos = []; BA.forEach(b => AC.forEach(a => combos.push(PM.salt(b, a))));
  const lvl = (s) => (s.c === 1 && s.a <= 2 && !s.b.mn.includes('(')) ? 1 : (!s.b.mn.includes('(') && !(s.a > 1 && s.c > 1)) ? 2 : 3;
  const S1 = combos.filter(s => lvl(s) === 1), S2 = combos.filter(s => lvl(s) <= 2), S3 = combos;
  const mk = (s, a, c2, paren) => s.b.m + (a > 1 ? a : '') + (c2 > 1 ? (paren ? '(' + s.ac.r + ')' : s.ac.r) + c2 : s.ac.r);
  const wrongSalt = (s) => uniq([mk(s, s.c, s.a, s.ac.poly), mk(s, s.a, s.c, false), mk(s, 1, 1, s.ac.poly), mk(s, s.a + 1, s.c, s.ac.poly), mk(s, s.a, s.c + 1, s.ac.poly), mk(s, s.k, 1, false)].filter(x => x !== s.f), 3);
  const withPad = (s, w) => fix(w, s.f, S3.map(x => x.f));
  const saltChoice = (s) => choice(`Која је формула соли <b>${s.name}</b>?`, s.f, withPad(s, wrongSalt(s)), `${c(PM.base(s.b.f).ion)} + ${c(PM.resIon(s.ac))} ⇒ ${c(s.f)} (укрштање наелектрисања).`);
  PM.gen.soli = [
    L(1, () => pickLvl(S1, saltChoice)),
    L(1, () => { const s = pick(S1); return PM.choiceRaw(`Како се зове со ${c(s.f)}?`, s.name, others(S1.map(x => x.name), s.name, 3), `${c(s.f)} садржи ${s.b.mn} и ${s.ac.rn}.`); }),
    L(1, () => { const s = pick(S1.filter(x => x.a === 1)); return input(`Напиши формулу соли: <b>${s.name}</b>.`, s.f, 'chem', `${s.b.mn} + ${s.ac.rn} ⇒ ${c(s.f)}.`); }),
    L(1, () => { const rows = shuffle(uniq2(S1)).slice(0, 4); return PM.matchRaw('Повежи со са називом.', rows.map(s => [c(s.f), s.name]), 'Назив соли: метал-остатак.'); }),
    L(1, () => { const s = pick(S1); return PM.choiceRaw(`Који киселински остатак садржи со ${c(s.f)}?`, c(PM.resIon(s.ac)), others(AC.map(x => c(PM.resIon(x))), c(PM.resIon(s.ac)), 3), `У ${c(s.f)} остатак је ${c(s.ac.r)} (${s.ac.rn}).`); }),
    L(2, () => { const s = pick(S2.filter(x => x.a > 1 || x.c > 1)); return input(`Напиши формулу соли од ${c(s.b.ion)} и ${c(PM.resIon(s.ac))}.`, s.f, 'chem', `Укрстимо наелектрисања: ${c(s.f)}.`); }),
    L(2, () => pickLvl(S2, saltChoice)),
    L(2, () => { const s = pick(S2); return PM.choiceRaw(`Од које киселине је настала со ${c(s.f)}?`, PM.acidName(s.ac), others(AC.map(PM.acidName), PM.acidName(s.ac), 3), `Остатак ${s.ac.rn} потиче од киселине ${c(s.ac.f)} (${PM.acidName(s.ac)}).`); }),
    L(2, () => { const s = pick(S2); return PM.choiceRaw(`Од које базе је настала со ${c(s.f)}?`, c(s.b.f), others(BA.filter(x => x.f !== s.b.f).map(x => c(x.f)), '', 3), `Метал у соли је ${s.b.mn}, па је база ${c(s.b.f)}.`); }),
    L(2, () => { const rows = shuffle(uniq2(S2)).slice(0, 5); return PM.matchRaw('Повежи со са називом.', rows.map(s => [c(s.f), s.name]), 'Назив: метал-остатак.'); }),
    L(3, () => { const s = pick(S3.filter(x => x.a > 1 || x.c > 1)); return input(`Напиши формулу соли: <b>${s.name}</b>.`, s.f, 'chem', `${c(s.b.ion)} + ${c(PM.resIon(s.ac))} ⇒ ${c(s.f)}.`); }),
    L(3, () => { const s = pick(S3.filter(x => x.c > 1 && x.ac.poly)); return input(`Напиши формулу соли од ${c(s.b.ion)} и ${c(PM.resIon(s.ac))}. <small>(Не заборави заграду!)</small>`, s.f, 'chem', `Када остатак са више атома треба више пута – заграда: ${c(s.f)}.`); }),
    L(3, () => pickLvl(S3.filter(x => x.a > 1 || x.c > 1), saltChoice)),
    L(3, () => { const s = pick(S3.filter(x => x.ac.poly)); const n = PM.atoms(s.f).O; return choice(`Колико атома кисеоника има у формули соли ${c(s.f)}?`, String(n), fix([n + 1, n - 1, n + 2, n * 2].map(String), String(n), ['3', '4', '6']), `Пребројимо: сви атоми O у ${c(s.f)} = ${n}.`); }),
    L(3, () => { const rows = shuffle(uniq2(S3.filter(x => x.a > 1 || x.c > 1))).slice(0, 4); return PM.matchRaw('Повежи со са називом.', rows.map(s => [c(s.f), s.name]), 'Назив: метал-остатак.'); }),
  ];
  function uniq2(arr) { const seen = new Set(); return arr.filter(s => { if (seen.has(s.name) || seen.has(s.f)) return false; seen.add(s.name); seen.add(s.f); return true; }); }
  function pickLvl(list, fn) { return fn(pick(list)); }
})(globalThis);
