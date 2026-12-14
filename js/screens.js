/* Екрани: учење, вежбаоница, формуле, профил */
(function (G) {
  const PM = G.PM; const S = PM.S; const c = PM.c;
  const shade = (hex, p) => { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.max(0, Math.min(255, Math.round(v * (1 + p)))); return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join(''); };
  const offs = [0, -38, -58, -38, 0, 38, 58, 38];
  const GR = {
    2: { units: ['kiseline', 'baze'], t: 'Формуле киселина и база', color: '#ff9600', lv: 2 },
    3: { units: ['kiseline', 'baze', 'soli', 'jednacine'], t: 'Једначине реакција база и киселина', color: '#58cc02', lv: 3 },
    4: { units: ['jednacine', 'mol'], t: 'Стехиометрија са молима', color: '#ff4b4b', lv: 3 },
    5: { units: ['molmasa', 'stehio', 'mol'], t: 'Стехиометрија: молови, грами, моларна маса', color: '#ce82ff', lv: 3 },
  };
  PM.GR = GR;
  const stats = () => `<div class="stat fire"><span class="ic">🔥</span>${S.streak}</div><div class="stat xp"><span class="ic">⚡</span>${S.xp}</div><div class="stat"><span class="ic">👑</span>${PM.crowns()}</div>`;
  const unitById = (id) => PM.units.find(u => u.id === id);
  const gradeProg = (g) => { let d = 0, t = 0; GR[g].units.forEach(id => { const u = unitById(id); d += Math.min(PM.lessonsDone(id), u.lessons); t += u.lessons; }); return t ? d / t : 0; };
  PM.bestGrade = () => [5, 4, 3, 2].find(g => S.grades[g]) || 0;

  PM.s_learn = () => {
    let cur = null;
    PM.units.forEach((u, ui) => { if (!cur && PM.unitOpen(ui) && PM.lessonsDone(u.id) < u.lessons) cur = [ui, PM.lessonsDone(u.id)]; });
    const tot = PM.totalLessons(), dn = PM.crowns();
    let h = `<div class="topbar">${stats()}</div>`;
    h += `<div class="card hero fadeUp"><div class="hm">${PM.mascot(dn === 0 ? 'wave' : dn >= tot ? 'cheer' : 'happy')}</div><div><h3>${dn === 0 ? 'Здраво, ја сам Мола! 👋' : dn >= tot ? 'Ти си мајстор хемије! 🏆' : 'Настави где си стао!'}</h3><p>${dn === 0 ? 'Научићемо киселине, базе и соли – до оцене 5! Кликни на прву лекцију.' : `Завршено ${dn} од ${tot} лекција.`}</p><div class="progress" style="margin-top:8px"><i style="width:${dn / tot * 100}%"></i></div></div></div>`;
    h += `<div class="goal fadeUp"><div class="goal-t">🎯 Пут до оцене</div><div class="goal-row">${[2, 3, 4, 5].map(g => `<div class="gchip ${S.grades[g] ? 'ok' : ''}" style="--c:${GR[g].color}"><b>${g}</b><i><u style="width:${Math.round(gradeProg(g) * 100)}%"></u></i><small>${S.grades[g] ? '✓ положено' : Math.round(gradeProg(g) * 100) + '%'}</small></div>`).join('')}</div></div>`;
    PM.units.forEach((u, ui) => {
      const open = PM.unitOpen(ui), col = u.color, cd = shade(col, -.22);
      h += `<div class="unit-banner fadeUp" style="background:${open ? col : '#afafaf'};box-shadow:0 5px 0 ${open ? cd : '#8d8d8d'}"><div><div class="gtag">Оцена ${u.grade}</div><h2>${u.n}. ${u.title}</h2><p>${u.sub}</p></div><button class="btn ghost" data-theory="${ui}">📖 Теорија</button></div>`;
      h += '<div class="path">';
      for (let li = 0; li < u.lessons; li++) {
        const done = li < PM.lessonsDone(u.id), lock = !PM.lessonOpen(ui, li), isCur = cur && cur[0] === ui && cur[1] === li, last = li === u.lessons - 1;
        const icon = lock ? '🔒' : done ? '✓' : last ? '🏆' : '★';
        h += `<div class="node-wrap" style="left:${offs[li % offs.length]}px">`;
        if (isCur) h += `<div class="start-bubble" style="color:${col}">ПОЧНИ</div>`;
        h += `<button class="node ${done ? 'done' : isCur ? 'cur' : lock ? 'lock' : 'done'}" style="--c:${col};--cd:${cd}" data-u="${ui}" data-l="${li}" aria-label="Лекција ${li + 1}">${isCur ? '<span class="node-ring"></span>' : ''}${icon}${done && last ? '<span class="crown">👑</span>' : ''}</button>`;
        if (isCur) h += `<div class="path-mascot">${PM.mascot('wave')}</div>`;
        h += '</div>';
      }
      h += '</div>';
    });
    return h;
  };
  PM.b_learn = (root) => {
    root.querySelectorAll('[data-theory]').forEach(b => b.onclick = () => { PM.sfx.tap(); PM.showTheory(PM.units[+b.dataset.theory]); });
    root.querySelectorAll('.node').forEach(b => b.onclick = () => {
      const ui = +b.dataset.u, li = +b.dataset.l;
      if (!PM.lessonOpen(ui, li)) { PM.sfx.bad(); PM.toast(PM.unitOpen(ui) ? 'Прво заврши претходну лекцију 🔒' : 'Прво заврши претходну јединицу 🔒'); return; }
      PM.sfx.tap(); PM.startLesson(ui, li);
    });
  };

  /* ---------- Вежбаоница ---------- */
  const hasMatch = (id) => { const g = PM.gen[id]; if (g._hm === undefined) g._hm = g.some(e => { const x = PM.inst(e); return !!x && x.type === 'match'; }); return g._hm; };
  const matchOnly = (uid, n = 5) => {
    const ids = uid === 'mix' ? PM.units.map(u => u.id) : [uid]; const es = [];
    ids.forEach(id => PM.gen[id].forEach(e => { if (e._m === undefined) { const x = PM.inst(e); e._m = !!x && x.type === 'match'; } if (e._m) es.push(e); }));
    if (!es.length) return PM.makeSet(uid, 2, n);
    const out = []; let bag = PM.shuffle(es); while (out.length < n) { if (!bag.length) bag = PM.shuffle(es); out.push(bag.pop()); } return out;
  };
  const examSet = (g, n = 10) => {
    const cfg = GR[g]; const per = cfg.units.map(id => PM.gen[id].filter(e => e.l >= 2 || g === 2));
    const out = []; let i = 0; const bags = per.map(p => PM.shuffle(p));
    while (out.length < n) { const b = bags[i % bags.length]; if (!b.length) bags[i % bags.length] = PM.shuffle(per[i % per.length]); out.push(bags[i % bags.length].pop()); i++; }
    return PM.shuffle(out);
  };
  PM.practice = (kind, uid) => {
    if (kind.startsWith('exam')) {
      const g = +kind.slice(4);
      return PM.runSet({ mode: 'practice', set: examSet(g), key: kind, retry: () => PM.practice(kind), showExplain: true,
        onDone: (acc) => { if (acc >= 80 && !S.grades[g]) { S.grades[g] = 1; PM.save(); } },
        resultTitle: (acc) => acc >= 80 ? `Положио си за оцену ${g}! 🎓` : 'Тест завршен',
        resultMsg: (acc) => acc >= 80 ? `Тачност ${acc}% – ово је довољно за оцену ${g}! 🎉` : `Тачност ${acc}%. За оцену ${g} треба најмање 80% – пробај поново!` });
    }
    const mk = {
      match: () => matchOnly(uid, 5), mix2: () => PM.makeSet('mix', 2, 10), mix3: () => PM.makeSet('mix', 3, 10),
      unit: () => PM.makeSet(uid, 2, 10), unit3: () => PM.makeSet(uid, 3, 10),
    }[kind];
    PM.runSet({ mode: 'practice', set: mk(), key: kind + (uid || ''), retry: () => PM.practice(kind, uid), showExplain: true });
  };
  PM.s_practice = () => {
    let h = `<div class="topbar">${stats()}</div><h1 class="page-title">Вежбаоница 🎯</h1><p class="page-sub">Самосталне вежбе – без срца и без притиска. Рачунај, повезуј, понављај!</p>`;
    h += `<div class="section-label" style="text-align:left">Тест за оцену (10 задатака, положено од 80%)</div><div class="grid">`;
    [2, 3, 4, 5].forEach(g => { h += `<button class="pcard" style="--c:${GR[g].color}" data-p="exam${g}"><span class="big">${g}</span><span><b>Тест за оцену ${g} ${S.grades[g] ? '✅' : ''}</b><small>${GR[g].t}${S.best['exam' + g] ? ' · најбоље: ' + S.best['exam' + g] + '%' : ''}</small></span></button>`; });
    h += `</div><div class="section-label" style="text-align:left">Мешовито</div><div class="grid">
      <button class="pcard" style="--c:#58cc02" data-p="mix2"><span class="big">🎲</span><span><b>Мешовити задаци</b><small>10 задатака из свих јединица</small></span></button>
      <button class="pcard" style="--c:#ff4b4b" data-p="mix3"><span class="big">🔥</span><span><b>Изазов</b><small>10 тежих задатака</small></span></button>
      <button class="pcard" style="--c:#1cb0f6" data-p="match" data-u="mix"><span class="big">🔗</span><span><b>Повежи све</b><small>5 табли повезивања</small></span></button></div>`;
    h += `<div class="section-label" style="text-align:left">Задаци повезивања по јединицама</div><div class="grid">`;
    PM.units.filter(u => hasMatch(u.id)).forEach(u => { h += `<button class="pcard" style="--c:${u.color}" data-p="match" data-u="${u.id}"><span class="big">${u.icon}</span><span><b>${u.title}</b><small>Повезивање · најбоље: ${S.best['match' + u.id] || 0}%</small></span></button>`; });
    h += `</div><div class="section-label" style="text-align:left">Задаци по јединицама</div><div class="grid">`;
    PM.units.forEach(u => { h += `<button class="pcard" style="--c:${u.color}" data-p="unit" data-u="${u.id}"><span class="big">${u.icon}</span><span><b>${u.n}. ${u.title}</b><small>10 задатака · најбоље: ${S.best['unit' + u.id] || 0}%</small></span></button>`; });
    return h + '</div>';
  };
  PM.b_practice = (root) => root.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { PM.sfx.tap(); PM.practice(b.dataset.p, b.dataset.u); });

  /* ---------- Формуле ---------- */
  PM.s_formulas = () => {
    const T = PM.tbl; const card = (t, body) => `<div class="card fcard"><h3>${t}</h3>${body}</div>`;
    let h = `<div class="topbar">${stats()}</div><h1 class="page-title">Формуле 📘</h1><p class="page-sub">Све што треба да знаш на једном месту.</p>`;
    h += card('🧪 Киселине и остаци', T(['Киселина', 'Назив', 'Остатак'], PM.ACIDS.map(a => [`<b>${c(a.f)}</b>`, PM.acidName(a), `${c(PM.resIon(a))} <small>${a.rn}</small>`])));
    h += card('🧴 Базе', T(['База', 'Назив'], PM.BASES.map(b => [`<b>${c(b.f)}</b>`, b.name])));
    h += card('🧂 Соли', `<div class="formula">${PM.fmt('метал + остатак → со')}</div><p>Укрштање наелектрисања: ${c('Ca^2+')} + ${c('PO4^3-')} → ${c('Ca3(PO4)2')}</p><p>Назив: <b>метал-остатак</b> (нпр. ${c('Na2SO4')} – натријум-сулфат)</p>`);
    h += card('⚖️ Неутрализација', `<div class="formula">${PM.fmt('база + киселина → со + вода')}</div><div class="formula">${PM.fmt(PM.eqStr(PM.reaction(PM.base('Ca(OH)2'), PM.acid('H3PO4'))))}</div><p>Број H<sub>2</sub>O = број H<sup>+</sup> = број OH<sup>−</sup> (најмањи заједнички садржалац).</p>`);
    h += card('🔢 Мол и маса', `<div class="formula">n = m / M</div><div class="formula">m = n · M</div><div class="formula">n(A) / коеф(A) = n(B) / коеф(B)</div>`);
    h += card('⚗️ Атомске масе (Ar)', T(Object.keys(PM.AR), [Object.keys(PM.AR).map(k => PM.num(PM.AR[k]))]));
    h += `<h2 class="page-title" style="font-size:20px">Целокупна теорија</h2><div class="grid">`;
    PM.units.forEach((u, i) => { h += `<button class="pcard" style="--c:${u.color}" data-th="${i}"><span class="big">${u.icon}</span><span><b>${u.n}. ${u.title}</b><small>Отвори лекцију</small></span></button>`; });
    return h + '</div>';
  };
  PM.b_formulas = (root) => root.querySelectorAll('[data-th]').forEach(b => b.onclick = () => PM.showTheory(PM.units[+b.dataset.th]));

  /* ---------- Профил ---------- */
  PM.s_profile = () => {
    const acc = S.ok + S.bad ? Math.round(S.ok / (S.ok + S.bad) * 100) : 0; const bg = PM.bestGrade();
    let h = `<div class="topbar">${stats()}</div><div style="width:170px;margin:10px auto 0">${PM.mascot('happy')}</div><h1 class="page-title" style="text-align:center">Твој напредак</h1>`;
    h += `<div class="card" style="text-align:center"><h3>${bg ? 'Спреман/на си за оцену ' + bg + ' 🎓' : 'Положи тестове за оцену у Вежбаоници!'}</h3><div class="goal-row">${[2, 3, 4, 5].map(g => `<div class="gchip ${S.grades[g] ? 'ok' : ''}" style="--c:${GR[g].color}"><b>${g}</b><small>${S.grades[g] ? '✓ положено' : 'није још'}</small></div>`).join('')}</div></div>`;
    h += `<div class="stats-grid"><div class="sbox"><span class="ic">⚡</span><div><b>${S.xp}</b><small>XP бодова</small></div></div><div class="sbox"><span class="ic">🔥</span><div><b>${S.streak}</b><small>дана заредом</small></div></div><div class="sbox"><span class="ic">🎯</span><div><b>${acc}%</b><small>тачност</small></div></div><div class="sbox"><span class="ic">👑</span><div><b>${PM.crowns()}/${PM.totalLessons()}</b><small>лекција</small></div></div></div>`;
    h += `<div class="card" style="margin-top:16px"><h3>Подешавања</h3><label class="set"><span>🔊 Звук</span><input type="checkbox" id="snd" ${PM.soundOn ? 'checked' : ''}></label><label class="set"><span>🔓 Отвори све лекције</span><input type="checkbox" id="unl" ${S.unlockAll ? 'checked' : ''}></label><button class="btn red sm" id="rst" style="margin-top:10px">Обриши напредак</button></div>`;
    return h;
  };
  PM.b_profile = (root) => {
    root.querySelector('#snd').onchange = (e) => { PM.soundOn = S.sound = e.target.checked; PM.save(); };
    root.querySelector('#unl').onchange = (e) => { S.unlockAll = e.target.checked; PM.save(); };
    root.querySelector('#rst').onclick = () => { if (confirm('Сигурно желиш да обришеш сав напредак?')) { PM.reset(); PM.render(); } };
  };
})(globalThis);
