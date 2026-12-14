/* Језгро: помоћници, хемијски приказ, подаци (киселине, базе, соли), молске масе */
(function (G) {
  const PM = G.PM = G.PM || {};
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const lcm = (a, b) => a * b / gcd(a, b);

  /* ---------- приказ формула ---------- */
  // H2SO4 -> H<sub>2</sub>SO<sub>4</sub>; ->  → ; ^2- → степен-наелектрисање
  const fmt = (s) => {
    s = String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    s = s.replace(/\s*-&gt;\s*|\s*->\s*/g, ' → ');
    s = s.replace(/\^(\d*[+-])/g, (m, c) => '<sup>' + c.replace('-', '−') + '</sup>');
    s = s.replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');
    s = s.replace(/ \+ /g, ' + ').replace(/ - /g, ' − ');
    return s;
  };
  PM.c = (s) => '<span class="chem">' + fmt(s) + '</span>';   // инлајн хемија
  const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  PM.norm = (s) => String(s).replace(/[₀-₉]/g, (c) => SUB[c]).replace(/\s+/g, '').replace(/[−–]/g, '-');
  PM.num = (n) => String(Math.round(n * 1e6) / 1e6).replace('.', ',');   // 36.5 -> "36,5"
  PM.parseNum = (s) => { s = String(s).trim().replace(',', '.').replace(/[−–]/g, '-'); if (!/^-?\d+(\.\d+)?$/.test(s)) return null; return parseFloat(s); };

  /* ---------- атомске масе и молске масе ---------- */
  PM.AR = { H: 1, Li: 7, C: 12, N: 14, O: 16, F: 19, Na: 23, Mg: 24, Al: 27, P: 31, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65, Br: 80, I: 127, Ba: 137 };
  // бројање атома у формули: Ca3(PO4)2 -> {Ca:3,P:2,O:8}
  PM.atoms = (f) => {
    f = PM.norm(f); let i = 0;
    const num = () => { let s = ''; while (/\d/.test(f[i] || '')) s += f[i++]; return s ? +s : 1; };
    const grp = () => {
      const o = {};
      while (i < f.length && f[i] !== ')') {
        if (f[i] === '(') { i++; const g = grp(); i++; const k = num(); for (const e in g) o[e] = (o[e] || 0) + g[e] * k; }
        else if (/[A-Z]/.test(f[i])) { let e = f[i++]; if (/[a-z]/.test(f[i] || '')) e += f[i++]; const k = num(); o[e] = (o[e] || 0) + k; }
        else throw new Error('знак ' + f[i]);
      }
      return o;
    };
    return grp();
  };
  PM.mass = (f) => { const a = PM.atoms(f); let m = 0; for (const e in a) { if (PM.AR[e] === undefined) throw new Error('елемент ' + e); m += PM.AR[e] * a[e]; } return m; };

  /* ---------- киселине ---------- */
  // f: формула, r: киселински остатак (формула), k: број H (= наелектрисање остатка)
  PM.ACIDS = [
    { f: 'HCl', n: 'хлороводонична', r: 'Cl', rn: 'хлорид', k: 1, poly: false },
    { f: 'HF', n: 'флуороводонична', r: 'F', rn: 'флуорид', k: 1, poly: false },
    { f: 'HBr', n: 'бромоводонична', r: 'Br', rn: 'бромид', k: 1, poly: false },
    { f: 'HI', n: 'јодоводонична', r: 'I', rn: 'јодид', k: 1, poly: false },
    { f: 'HNO3', n: 'азотна', r: 'NO3', rn: 'нитрат', k: 1, poly: true },
    { f: 'HNO2', n: 'азотаста', r: 'NO2', rn: 'нитрит', k: 1, poly: true },
    { f: 'H2S', n: 'сумпороводонична', r: 'S', rn: 'сулфид', k: 2, poly: false },
    { f: 'H2SO4', n: 'сумпорна', r: 'SO4', rn: 'сулфат', k: 2, poly: true },
    { f: 'H2SO3', n: 'сумпораста', r: 'SO3', rn: 'сулфит', k: 2, poly: true },
    { f: 'H2CO3', n: 'угљена', r: 'CO3', rn: 'карбонат', k: 2, poly: true },
    { f: 'H3PO4', n: 'фосфорна', r: 'PO4', rn: 'фосфат', k: 3, poly: true },
  ];
  PM.acid = (f) => PM.ACIDS.find(a => a.f === f);
  PM.resCharge = (a) => '^' + (a.k > 1 ? a.k : '') + '-';     // ^2-
  PM.resIon = (a) => a.r + PM.resCharge(a);                    // SO4^2-
  PM.acidName = (a) => a.n + ' киселина';

  /* ---------- базе ---------- */
  // m: симбол метала, z: наелектрисање, mn: назив метала
  PM.BASES = [
    { m: 'Na', z: 1, mn: 'натријум' }, { m: 'K', z: 1, mn: 'калијум' }, { m: 'Li', z: 1, mn: 'литијум' },
    { m: 'Ca', z: 2, mn: 'калцијум' }, { m: 'Mg', z: 2, mn: 'магнезијум' }, { m: 'Ba', z: 2, mn: 'баријум' },
    { m: 'Zn', z: 2, mn: 'цинк' }, { m: 'Cu', z: 2, mn: 'бакар(II)' }, { m: 'Fe', z: 2, mn: 'гвожђе(II)' },
    { m: 'Al', z: 3, mn: 'алуминијум' }, { m: 'Fe', z: 3, mn: 'гвожђе(III)' },
  ].map(b => Object.assign(b, { f: b.m + (b.z > 1 ? '(OH)' + b.z : 'OH'), name: b.mn + '-хидроксид', ion: b.m + '^' + (b.z > 1 ? b.z : '') + '+' }));
  PM.base = (f) => PM.BASES.find(b => b.f === f);

  /* ---------- соли ---------- */
  // со Me_a (R)_b : a = k/g, b = z/g
  PM.salt = (b, ac) => {
    const g = gcd(b.z, ac.k), a = ac.k / g, c = b.z / g;
    const f = b.m + (a > 1 ? a : '') + (c > 1 ? (ac.poly ? '(' + ac.r + ')' : ac.r) + c : ac.r);
    return { f, a, c, name: b.mn + '-' + ac.rn, b, ac };
  };
  // реакција неутрализације: aБаза + bКиселина → Со + wH2O
  PM.reaction = (b, ac) => {
    const s = PM.salt(b, ac), g = gcd(b.z, ac.k);
    const cb = ac.k / g, ca = b.z / g, cw = lcm(b.z, ac.k);
    return { base: b, acid: ac, salt: s, cb, ca, cw, eq: [cb, b.f, ca, ac.f, 1, s.f, cw, 'H2O'] };
  };
  PM.eqStr = (r, hide) => {   // хide: скуп индекса коефицијената (0..3) које скривамо
    const co = [r.cb, r.ca, 1, r.cw], fs = [r.base.f, r.acid.f, r.salt.f, 'H2O'];
    const t = (i) => (hide && hide.includes(i) ? '__' : (co[i] === 1 ? '' : co[i])) + fs[i];
    return t(0) + ' + ' + t(1) + ' -> ' + t(2) + ' + ' + t(3);
  };
  PM.balanced = (r) => PM.eqStr(r);
  // Проверена атомска равнотежа (за самотест)
  PM.checkReaction = (r) => {
    const sum = (list) => { const o = {}; list.forEach(([c, f]) => { const a = PM.atoms(f); for (const e in a) o[e] = (o[e] || 0) + a[e] * c; }); return o; };
    const L = sum([[r.cb, r.base.f], [r.ca, r.acid.f]]), Rr = sum([[1, r.salt.f], [r.cw, 'H2O']]);
    const ks = new Set([...Object.keys(L), ...Object.keys(Rr)]); return [...ks].every(k => (L[k] || 0) === (Rr[k] || 0));
  };

  PM.shuffle = shuffle; PM.pick = pick; PM.R = R; PM.fmt = fmt; PM.gcd = gcd; PM.lcm = lcm;
  PM.gen = {}; PM.units = PM.units || [];
  PM.valid = (x) => !!x;

  /* ---------- конструктори задатака ---------- */
  PM.choice = (q, ans, wrong, explain) => {
    const opts = shuffle([ans, ...wrong]);
    return { type: 'choice', q, opts: opts.map(fmt), ans: opts.indexOf(ans), explain };
  };
  PM.choiceRaw = (q, ans, wrong, explain) => { const opts = shuffle([ans, ...wrong]); return { type: 'choice', q, opts, ans: opts.indexOf(ans), explain }; };
  // mode: 'chem' (формула) или 'num' (број)
  PM.input = (q, ans, mode, explain, extra) => Object.assign({ type: 'input', q, ans: String(ans), mode, explain }, extra || {});
  PM.match = (q, pairs, explain) => ({ type: 'match', q, pairs: pairs.map(([a, b]) => [fmt(a), fmt(b)]), explain });
  PM.matchRaw = (q, pairs, explain) => ({ type: 'match', q, pairs, explain });
  // коефицијенти: eq = делови са '__' слотовима; ans = низ целих бројева
  PM.coef = (q, parts, ans, explain) => ({ type: 'coef', q, parts, ans, explain });
  PM.uniq = (arr, n) => { const s = new Set(); const o = []; for (const x of arr) { if (!s.has(x)) { s.add(x); o.push(x); } if (o.length >= n) break; } return o; };
})(globalThis);
