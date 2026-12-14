/* Теорија: јединице 5–7 (стехиометрија) – школски, визуелно */
(function (G) {
  const PM = G.PM; const c = PM.c; const num = PM.num; const M = PM.mass;
  const F = (s) => `<div class="formula">${PM.fmt(s)}</div>`;
  const tip = (s) => `<div class="tip">💡 ${s}</div>`;
  const RX = (b, a) => PM.reaction(PM.base(b), PM.acid(a));
  const species = (r) => [{ f: r.base.f, co: r.cb, t: 'r' }, { f: r.acid.f, co: r.ca, t: 'r' }, { f: r.salt.f, co: 1, t: 'p' }, { f: 'H2O', co: r.cw, t: 'p' }];
  const SC = ['#1cb0f6', '#ff9600', '#58cc02', '#ce82ff'];   // боје супстанци

  // „честице“ – обојене плочице, онолико колико је коефицијент
  const chips = (r) => species(r).map((s, i) => `<span class="grp">${Array.from({ length: s.co }, () => `<span class="mchip" style="--c:${SC[i]}">${c(s.f)}</span>`).join('')}</span>${i === 1 ? '<span class="op">→</span>' : i === 0 || i === 2 ? '<span class="op">+</span>' : ''}`).join('');
  // табела испод једначине: редови = [коеф, n, M, m]
  const eqTable = (r, rows, k = 1) => {
    const s = species(r);
    const head = s.map((x, i) => `<th style="background:${SC[i]}">${x.co > 1 ? x.co : ''}${c(x.f)}</th>`).join('');
    const lab = { co: ['коефицијент', (x) => x.co], n: ['n (mol)', (x) => num(x.co * k)], M: ['M (g/mol)', (x) => num(M(x.f))], m: ['m (g)', (x) => num(x.co * k * M(x.f))] };
    return `<div class="tbl-wrap"><table class="tbl eqt2"><tr><th></th>${head}</tr>${rows.map(rw => `<tr><td class="rl">${lab[rw][0]}</td>${s.map(x => `<td>${lab[rw][1](x)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  };
  // школско решење: Дато / Треба / корак 1-2-3
  const solution = (r, gf, gm, tf) => {
    const s = species(r); const g = s.find(x => x.f === gf), t = s.find(x => x.f === tf);
    const n1 = gm / M(gf), n2 = n1 * t.co / g.co, m2 = n2 * M(tf);
    return `<div class="sol">
      <div class="sol-h"><div><b>Дато:</b> m(${c(gf)}) = ${num(gm)} g</div><div><b>Треба:</b> m(${c(tf)}) = ?</div></div>
      <div class="sol-eq">${c(PM.eqStr(r))}</div>
      <div class="sol-st"><b>1</b><div>Грам → мол:<br>M(${c(gf)}) = ${num(M(gf))} g/mol<br>n(${c(gf)}) = m / M = ${num(gm)} / ${num(M(gf))} = <u>${num(n1)} mol</u></div></div>
      <div class="sol-st"><b>2</b><div>Однос из једначине (${c(gf)} : ${c(tf)} = ${g.co} : ${t.co}):<br>n(${c(tf)}) = ${num(n1)} · ${t.co} / ${g.co} = <u>${num(n2)} mol</u></div></div>
      <div class="sol-st"><b>3</b><div>Мол → грам:<br>M(${c(tf)}) = ${num(M(tf))} g/mol<br>m(${c(tf)}) = n · M = ${num(n2)} · ${num(M(tf))} = <u>${num(m2)} g</u></div></div>
      <div class="sol-ans">✔ Одговор: m(${c(tf)}) = <b>${num(m2)} g</b></div></div>`;
  };
  // школско решење само са молима
  const molSolution = (r, gf, gn, tf) => {
    const s = species(r); const g = s.find(x => x.f === gf), t = s.find(x => x.f === tf); const n2 = gn * t.co / g.co;
    return `<div class="sol">
      <div class="sol-h"><div><b>Дато:</b> n(${c(gf)}) = ${num(gn)} mol</div><div><b>Треба:</b> n(${c(tf)}) = ?</div></div>
      <div class="sol-eq">${c(PM.eqStr(r))}</div>
      <div class="sol-st"><b>1</b><div>Однос коефицијената: ${c(gf)} : ${c(tf)} = ${g.co} : ${t.co}</div></div>
      <div class="sol-st"><b>2</b><div>Пропорција: ${g.co} mol ${c(gf)} → ${t.co} mol ${c(tf)}<br>${num(gn)} mol ${c(gf)} → x<br>x = ${num(gn)} · ${t.co} / ${g.co} = <u>${num(n2)} mol</u></div></div>
      <div class="sol-ans">✔ Одговор: n(${c(tf)}) = <b>${num(n2)} mol</b></div></div>`;
  };
  // разлагање моларне масе
  const breakM = (f) => {
    const a = PM.atoms(f); const rows = Object.keys(a).map(e => `<tr><td><b>${e}</b></td><td>${a[e]}</td><td>${num(PM.AR[e])}</td><td>${a[e]} · ${num(PM.AR[e])} = <b>${num(a[e] * PM.AR[e])}</b></td></tr>`).join('');
    return `<div class="tbl-wrap"><table class="tbl"><tr><th>Елемент</th><th>Број атома</th><th>Ar</th><th>Производ</th></tr>${rows}<tr class="tot"><td colspan="3">M(${c(f)}) = збир</td><td><b>${num(M(f))} g/mol</b></td></tr></table></div>`;
  };

  /* ================= 5. Молови ================= */
  PM.units.push({
    id: 'mol', n: 5, icon: '🔢', color: '#ff4b4b', grade: 4, title: 'Стехиометрија: молови', sub: 'односи количина супстанце',
    slides: [
      { mood: 'happy', title: 'Једначина је као рецепт', html: `<p>Рецепт за сендвич: <b>2 парчета хлеба + 1 кобасица → 1 сендвич</b>. Ако хоћеш 3 сендвича, треба ти 3 пута више свега!</p><p>Једначина реакције је исто такав <b>рецепт</b>. Погледај шта „кува“ реакција:</p><div class="chips">${chips(RX('NaOH', 'H2SO4'))}</div><p>Коефицијенти (бројеви испред формула) кажу <b>колико чега</b> треба и колико настаје.</p>${F(PM.eqStr(RX('NaOH', 'H2SO4')))}` },
      { mood: 'think', title: 'Шта је мол?', html: `<p>Честица је толико мало да их не можемо бројати једну по једну. Зато их бројимо „на гомиле“ – у <b>молима</b>.</p><div class="cmp"><div><b>1 туце</b><span>= 12 комада</span></div><div><b>1 mol</b><span>= 6·10²³ честица</span></div></div><p><b>n</b> је <b>количина супстанце</b> и мери се у <b>mol</b>.</p>${tip('Не мораш да памтиш 6·10²³. Битно је: молови се односе исто као коефицијенти!')}` },
      { mood: 'cheer', title: 'Коефицијенти = молови', html: `<p>Исти рецепт можемо да „умножимо“ колико хоћемо – однос остаје исти:</p>${eqTable(RX('NaOH', 'H2SO4'), ['co', 'n'], 1)}<p class="cap">једно извођење реакције (коефицијенти = mol)</p>${eqTable(RX('NaOH', 'H2SO4'), ['n'], 3)}<p class="cap">пута 3 – сви молови × 3</p>${eqTable(RX('NaOH', 'H2SO4'), ['n'], 0.5)}<p class="cap">пута 0,5 – сви молови × 0,5</p>` },
      { mood: 'think', title: 'Метода пропорције', html: `<p>Када знаш количину једне супстанце, нађи другу <b>пропорцијом</b>:</p><div class="prop"><div><b>коеф(A)</b> mol A</div><span>→</span><div><b>коеф(B)</b> mol B</div></div><div class="prop"><div><b>n(A)</b> mol A</div><span>→</span><div><b>x</b> mol B</div></div>${F('x = n(A) · коеф(B) / коеф(A)')}${tip('Читај као: „колико пута је n(A) веће од коефицијента A, толико пута је веће и n(B)“.')}` },
      { mood: 'cheer', title: 'Школски пример 1', html: `<p><b>Задатак:</b> Колико mol натријум-сулфата настаје када реагује 4 mol NaOH?</p>${molSolution(RX('NaOH', 'H2SO4'), 'NaOH', 4, 'Na2SO4')}` },
      { mood: 'happy', title: 'Школски пример 2 (тежи)', html: `<p><b>Задатак:</b> Колико mol фосфорне киселине реагује са 1,5 mol калцијум-хидроксида?</p>${molSolution(RX('Ca(OH)2', 'H3PO4'), 'Ca(OH)2', 1.5, 'H3PO4')}${tip('Прво <b>уједначи једначину</b>! Без правих коефицијената и пропорција је погрешна.')}` },
    ], lessons: 4,
  });

  /* ================= 6. Моларна маса ================= */
  PM.units.push({
    id: 'molmasa', n: 6, icon: '⚗️', color: '#00cd9c', grade: 5, title: 'Моларна маса', sub: 'M, маса и количина супстанце',
    slides: [
      { mood: 'happy', title: 'Колико „тежи“ један мол?', html: `<p><b>Моларна маса (M)</b> је маса <b>једног мола</b> супстанце. Мери се у <b>g/mol</b>.</p><div class="cmp"><div><b>1 mol H₂O</b><span>тежи 18 g</span></div><div><b>1 mol NaOH</b><span>тежи 40 g</span></div></div><p>Бројчано је једнака збиру <b>атомских маса (Ar)</b> свих атома у формули.</p>` },
      { mood: 'think', title: 'Атомске масе (Ar)', html: `<p>У задацима су дате или користи заокружене вредности:</p>${PM.tbl(['H', 'C', 'N', 'O', 'F', 'Na', 'Mg', 'Al'], [[1, 12, 14, 16, 19, 23, 24, 27]])}${PM.tbl(['P', 'S', 'Cl', 'K', 'Ca', 'Fe', 'Cu', 'Zn', 'Ba'], [[31, 32, '35,5', 39, 40, 56, 64, 65, 137]])}` },
      { mood: 'cheer', title: 'Рачунање M корак по корак', html: `<p>Пример: <b>M(${c('H2SO4')})</b></p>${breakM('H2SO4')}<p>Сада са <b>заградом</b> – индекс иза заграде множи све унутра:</p>${breakM('Ca(OH)2')}${tip('Ca(OH)<sub>2</sub> има 1 Ca, <b>2</b> O и <b>2</b> H.')}` },
      { mood: 'think', title: 'Троугао: m, n, M', html: `<div class="tri"><div class="tri-t">m</div><div class="tri-b"><span>n</span><i>·</i><span>M</span></div></div><p>Заклони оно што тражиш:</p><div class="trigrid"><div><b>m</b> = n · M<small>маса из количине</small></div><div><b>n</b> = m / M<small>количина из масе</small></div><div><b>M</b> = m / n<small>моларна маса</small></div></div><p><b>m</b> – маса (g), <b>n</b> – количина (mol), <b>M</b> – моларна маса (g/mol).</p>` },
      { mood: 'cheer', title: 'Школски пример', html: `<div class="sol"><div class="sol-h"><div><b>Дато:</b> m(${c('H2SO4')}) = 49 g</div><div><b>Треба:</b> n = ?</div></div><div class="sol-st"><b>1</b><div>M(${c('H2SO4')}) = ${num(M('H2SO4'))} g/mol</div></div><div class="sol-st"><b>2</b><div>n = m / M = 49 / ${num(M('H2SO4'))} = <u>0,5 mol</u></div></div><div class="sol-ans">✔ n(${c('H2SO4')}) = <b>0,5 mol</b></div></div><div class="sol"><div class="sol-h"><div><b>Дато:</b> n(NaOH) = 2 mol</div><div><b>Треба:</b> m = ?</div></div><div class="sol-st"><b>1</b><div>M(NaOH) = 23 + 16 + 1 = ${num(M('NaOH'))} g/mol</div></div><div class="sol-st"><b>2</b><div>m = n · M = 2 · ${num(M('NaOH'))} = <u>80 g</u></div></div><div class="sol-ans">✔ m(NaOH) = <b>80 g</b></div></div>` },
    ], lessons: 4,
  });

  /* ================= 7. Стехиометрија са масама ================= */
  PM.units.push({
    id: 'stehio', n: 7, icon: '🏆', color: '#ff86d0', grade: 5, title: 'Стехиометрија са масама', sub: 'g, mol и моларна маса заједно',
    slides: [
      { mood: 'think', title: 'Мол је мост између грама', html: `<p>Једначина „зна“ само за <b>молове</b>. Грамима не можемо директно да поредимо супстанце – зато увек пролазимо кроз молове:</p><div class="bridge"><div class="bb g">m(A)<small>познато, у g</small></div><div class="ba">÷ M(A)</div><div class="bb n">n(A)<small>mol</small></div><div class="ba">× коеф(B) / коеф(A)</div><div class="bb n">n(B)<small>mol</small></div><div class="ba">× M(B)</div><div class="bb g">m(B)<small>тражено, у g</small></div></div>` },
      { mood: 'cheer', title: '4 корака до петице', html: `<div class="steps big"><div><b>1</b><span><u>Једначина</u> – напиши и уједначи.</span></div><div><b>2</b><span><u>Грам → мол</u> познате супстанце: n = m / M</span></div><div><b>3</b><span><u>Пропорција</u> по коефицијентима: n(B) = n(A) · коеф(B) / коеф(A)</span></div><div><b>4</b><span><u>Мол → грам</u> тражене супстанце: m = n · M</span></div></div>${tip('Ако у задатку нема грама (само mol), радиш <b>само корак 1 и 3</b>.')}` },
      { mood: 'happy', title: 'Једначина у табели', html: `<p>Корисно је све сложити у табелу испод једначине. Ево једног „извођења“ реакције (коефицијенти = mol):</p>${eqTable(RX('NaOH', 'H2SO4'), ['co', 'n', 'M', 'm'], 1)}<p>Видиш? Масе реактаната (2·40 + 98 = 178 g) једнаке су маси производа (142 + 2·18 = 178 g) – <b>закон одржања масе</b> ✔</p>` },
      { mood: 'cheer', title: 'Школски пример 1', html: `<p><b>Задатак:</b> Колико g натријум-сулфата настаје у реакцији 80 g NaOH са сумпорном киселином?</p>${solution(RX('NaOH', 'H2SO4'), 'NaOH', 80, 'Na2SO4')}` },
      { mood: 'think', title: 'Школски пример 2', html: `<p><b>Задатак:</b> Колико g HCl је потребно за потпуну реакцију са 37 g Ca(OH)<sub>2</sub>?</p>${solution(RX('Ca(OH)2', 'HCl'), 'Ca(OH)2', 37, 'HCl')}` },
      { mood: 'happy', title: 'Школски пример 3 (тежи)', html: `<p><b>Задатак:</b> Колико g фосфорне киселине реагује са 111 g Ca(OH)<sub>2</sub>?</p>${solution(RX('Ca(OH)2', 'H3PO4'), 'Ca(OH)2', 111, 'H3PO4')}${tip('Пази: коефицијенти 3 и 2 само помажу да нађеш <b>однос молова</b> – не множи њима грамове!')}` },
      { mood: 'think', title: 'Чести промашаји', html: `<div class="mist"><div><span>❌</span>Заборавио си да уједначиш једначину.</div><div><span>❌</span>Грамове поредиш директно са коефицијентима.</div><div><span>❌</span>Заборавиш заграду при рачунању M (нпр. Ca(OH)<sub>2</sub>).</div><div><span>❌</span>Мешаш n (mol) и m (g) у истој пропорцији.</div><div><span>✅</span>Увек: <b>g → mol → mol → g</b>.</div></div>` },
    ], lessons: 5,
  });
})(globalThis);
