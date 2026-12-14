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

  PM.units.push({
    id: 'mol', n: 5, icon: '🔢', color: '#ff4b4b', grade: 4, title: 'Стехиометрија: молови', sub: 'односи количина супстанце',
    slides: [
      { mood: 'think', title: 'Мол – јединица количине', html: `<p><b>Количина супстанце</b> се мери у <b>молима</b> (mol). Означавамо је са <b>n</b>.</p><p>Једначина реакције говори у ком односу реагују <b>молови</b>.</p>${F(eq('NaOH', 'H2SO4'))}<p>Читамо: <b>2 mol</b> NaOH реагује са <b>1 mol</b> H<sub>2</sub>SO<sub>4</sub> и даје <b>1 mol</b> Na<sub>2</sub>SO<sub>4</sub> и <b>2 mol</b> H<sub>2</sub>O.</p>` },
      { mood: 'happy', title: 'Коефицијенти = односи молова', html: `<p>Коефицијент испред формуле је број молова у једначини.</p>${F('n(A) : n(B) = коеф(A) : коеф(B)')}<p>Зато важи пропорција:</p>${F('n(A) / коеф(A) = n(B) / коеф(B)')}` },
      { mood: 'cheer', title: 'Пример 1', html: `<p>${c(eq('NaOH', 'H2SO4'))}</p><p><b>Колико mol Na<sub>2</sub>SO<sub>4</sub> настаје од 4 mol NaOH?</b></p><div class="steps"><div><b>1</b><span>2 mol NaOH → 1 mol Na₂SO₄</span></div><div><b>2</b><span>4 mol NaOH → x</span></div><div><b>3</b><span>x = 4 · 1 / 2 = <b>2 mol</b></span></div></div>` },
      { mood: 'think', title: 'Пример 2: више од једног', html: `<p>${c(eq('Ca(OH)2', 'H3PO4'))}</p><p><b>Колико mol H<sub>3</sub>PO<sub>4</sub> реагује са 1,5 mol Ca(OH)<sub>2</sub>?</b></p><p>Коефицијенти: Ca(OH)<sub>2</sub> = 3, H<sub>3</sub>PO<sub>4</sub> = 2.</p>${F('n(H3PO4) = 1,5 · 2 / 3 = 1 mol')}${tip('Увек: <b>познато × (коеф траженог / коеф познатог)</b>.')}` },
    ], lessons: 4,
  });

  PM.units.push({
    id: 'molmasa', n: 6, icon: '⚗️', color: '#00cd9c', grade: 5, title: 'Моларна маса', sub: 'M, маса и количина супстанце',
    slides: [
      { mood: 'happy', title: 'Моларна маса M', html: `<p><b>Моларна маса</b> (M) је маса <b>једног мола</b> супстанце, у g/mol. Добија се сабирањем атомских маса:</p>${F('M(H2SO4) = 2·1 + 32 + 4·16 = 98 g/mol')}` },
      { mood: 'think', title: 'Атомске масе (Ar)', html: `<p>Користимо заокружене вредности:</p>${tbl(['H', 'C', 'N', 'O', 'F', 'Na', 'Mg', 'Al'], [[1, 12, 14, 16, 19, 23, 24, 27]])}${tbl(['P', 'S', 'Cl', 'K', 'Ca', 'Fe', 'Cu', 'Zn', 'Ba'], [[31, 32, '35,5', 39, 40, 56, 64, 65, 137]])}${tip('Увек погледај да ли формула има заграду: ' + c('Ca(OH)2') + ' → Ca + 2·(O + H) = 40 + 34 = 74.')}` },
      { mood: 'cheer', title: 'Маса ⇄ количина', html: `${F('n = m / M')}${F('m = n · M')}<ul><li><b>n</b> – количина (mol)</li><li><b>m</b> – маса (g)</li><li><b>M</b> – моларна маса (g/mol)</li></ul><p>Пример: 49 g H<sub>2</sub>SO<sub>4</sub> → n = 49 / 98 = <b>0,5 mol</b>.</p>` },
      { mood: 'think', title: 'Троугао формуле', html: `<p>Заклони оно што тражиш:</p>${F('m = n · M   |   n = m / M   |   M = m / n')}<p>Пример: колико g је 2 mol NaOH? M(NaOH) = 23 + 16 + 1 = 40 g/mol, па је m = 2 · 40 = <b>80 g</b>.</p>` },
    ], lessons: 4,
  });

  PM.units.push({
    id: 'stehio', n: 7, icon: '🏆', color: '#ff86d0', grade: 5, title: 'Стехиометрија са масама', sub: 'g, mol и моларна маса заједно',
    slides: [
      { mood: 'cheer', title: 'Четири корака до петице', html: `<div class="steps"><div><b>1</b><span>Напиши и уједначи једначину.</span></div><div><b>2</b><span>Масу познате супстанце претвори у молове: n = m / M.</span></div><div><b>3</b><span>Помоћу коефицијената нађи молове тражене супстанце.</span></div><div><b>4</b><span>Молове претвори у масу: m = n · M.</span></div></div>` },
      { mood: 'think', title: 'Пример', html: `<p>${c(eq('NaOH', 'H2SO4'))}</p><p><b>Колико g Na<sub>2</sub>SO<sub>4</sub> настаје од 80 g NaOH?</b></p><div class="steps"><div><b>1</b><span>M(NaOH) = 40 g/mol → n = 80/40 = <b>2 mol</b></span></div><div><b>2</b><span>2 NaOH → 1 Na₂SO₄ ⇒ n = <b>1 mol</b></span></div><div><b>3</b><span>M(Na₂SO₄) = 142 g/mol ⇒ m = 1 · 142 = <b>142 g</b></span></div></div>` },
      { mood: 'happy', title: 'Други пример', html: `<p>${c(eq('Ca(OH)2', 'HCl'))}</p><p><b>Колико g HCl је потребно за 37 g Ca(OH)<sub>2</sub>?</b></p><p>M(Ca(OH)<sub>2</sub>) = 74 → n = 37/74 = 0,5 mol<br>Однос 1 : 2 ⇒ n(HCl) = 1 mol<br>M(HCl) = 36,5 ⇒ m = <b>36,5 g</b></p>${tip('Ако у задатку нису дате масе, прескочи кораке 2 и 4 – радиш само са моловима.')}` },
    ], lessons: 5,
  });
})(globalThis);
