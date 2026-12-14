/* Приказ и провера задатака */
(function (G) {
  const PM = G.PM; const { fmt, shuffle } = PM;
  const $ = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };
  PM.typeLabel = { choice: 'Одабери тачан одговор', input: 'Упиши одговор', match: 'Повежи парове', coef: 'Уједначи једначину' };

  PM.renderEx = function (ex, host, ctl) { host.innerHTML = ''; return PM['r_' + ex.type](ex, host, ctl); };

  /* ----- избор ----- */
  PM.r_choice = (ex, host, ctl) => {
    const box = $('<div class="opts"></div>'); let sel = -1; let locked = false;
    const btns = ex.opts.map((o, i) => {
      const b = $(`<button class="opt"><span class="k">${i + 1}</span><span class="t">${o}</span></button>`);
      b.onclick = () => { if (locked) return; sel = i; btns.forEach((x, j) => x.classList.toggle('sel', j === i)); PM.sfx.tap(); ctl.onReady(true); };
      box.appendChild(b); return b;
    });
    host.appendChild(box);
    const key = (e) => { const n = +e.key; if (n >= 1 && n <= btns.length) btns[n - 1].click(); };
    document.addEventListener('keydown', key);
    return {
      ready: () => sel >= 0,
      check() {
        locked = true; document.removeEventListener('keydown', key);
        const ok = sel === ex.ans;
        btns[sel].classList.remove('sel'); btns[sel].classList.add(ok ? 'right' : 'wrong');
        if (!ok) btns[ex.ans].classList.add('right');
        btns.forEach(b => b.disabled = true);
        return { ok, answer: ex.opts[ex.ans] };
      },
      destroy() { document.removeEventListener('keydown', key); },
    };
  };

  /* ----- унос (формула или број) ----- */
  const KEYS = {
    num: ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', ',', '⌫'],
    chem: ['H', 'O', 'N', 'C', 'S', 'P', 'F', 'Cl', 'Br', 'I', 'Na', 'K', 'Li', 'Ca', 'Mg', 'Ba', 'Zn', 'Cu', 'Fe', 'Al', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '(', ')', '⌫', 'C'],
  };
  PM.r_input = (ex, host, ctl) => {
    const mode = ex.mode === 'num' ? 'num' : 'chem';
    const touch = matchMedia('(pointer:coarse)').matches;
    const box = $(`<div><div class="ansbox"><label>${mode === 'num' ? 'Одговор:' : 'Формула:'}</label><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" ${touch ? 'inputmode="none"' : ''} placeholder="${mode === 'num' ? 'број' : 'нпр. Ca(OH)2'}"></div><div class="preview"></div><div class="keypad ${mode}"></div></div>`);
    const ab = box.querySelector('.ansbox'), inp = box.querySelector('input'), pv = box.querySelector('.preview'), kp = box.querySelector('.keypad');
    KEYS[mode].forEach(k => {
      const cls = /^[0-9,]$/.test(k) ? 'dig' : '⌫C'.includes(k) ? 'fn' : (k === '(' || k === ')') ? 'dig' : 'el';
      const b = $(`<button class="key ${cls}">${k}</button>`);
      b.onmousedown = (e) => e.preventDefault();
      b.onclick = () => {
        PM.sfx.tap();
        if (k === '⌫') { const s = inp.selectionStart, e = inp.selectionEnd; if (s !== e) inp.setRangeText('', s, e, 'end'); else if (s > 0) inp.setRangeText('', s - 1, s, 'end'); }
        else if (k === 'C') inp.value = '';
        else inp.setRangeText(k, inp.selectionStart, inp.selectionEnd, 'end');
        if (!touch) inp.focus();
        upd();
      };
      kp.appendChild(b);
    });
    const upd = () => { pv.innerHTML = mode === 'chem' && inp.value.trim() ? '<span class="chem">' + fmt(inp.value) + '</span>' : ''; ctl.onReady(inp.value.trim().length > 0); };
    inp.addEventListener('input', upd);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); ctl.onEnter && ctl.onEnter(); } });
    host.appendChild(box); if (!touch) setTimeout(() => inp.focus(), 60);
    return {
      ready: () => inp.value.trim().length > 0,
      check() {
        const v = inp.value; let ok = false, hint = '';
        if (mode === 'num') { const n = PM.parseNum(v), a = parseFloat(ex.ans); ok = n !== null && Math.abs(n - a) < 0.011; }
        else {
          const u = PM.norm(v), a = PM.norm(ex.ans); ok = u === a;
          if (!ok) { try { const x = PM.atoms(u), y = PM.atoms(a); if (JSON.stringify(Object.entries(x).sort()) === JSON.stringify(Object.entries(y).sort())) hint = 'Атоми су исти, али формула није правилно написана (провери заграде и редослед).'; } catch (er) { if (/[a-z]/.test(v) && !/[A-Z]/.test(v)) hint = 'Пази на велика и мала слова: први слово симбола је велико (Na, Ca, Cl).'; } }
        }
        inp.readOnly = true; ab.classList.add(ok ? 'right' : 'wrong'); kp.classList.add('hide');
        return { ok, answer: mode === 'num' ? PM.num(parseFloat(ex.ans)) : '<span class="chem">' + fmt(ex.ans) + '</span>', hint };
      },
      destroy() { },
    };
  };

  /* ----- коефицијенти ----- */
  PM.r_coef = (ex, host, ctl) => {
    const vals = ex.ans.map(() => 1); let locked = false, si = 0;
    const row = $('<div class="eqrow"></div>'); const slots = [];
    ex.parts.forEach(p => {
      if (p === null) {
        const i = si++;
        const w = $(`<span class="cslot"><button class="cb up" aria-label="више">▲</button><b class="cv">1</b><button class="cb dn" aria-label="мање">▼</button></span>`);
        const cv = w.querySelector('.cv');
        const set = (d) => { if (locked) return; vals[i] = Math.min(9, Math.max(1, vals[i] + d)); cv.textContent = vals[i]; PM.sfx.tap(); };
        w.querySelector('.up').onclick = () => set(1); w.querySelector('.dn').onclick = () => set(-1);
        row.appendChild(w); slots.push(w);
      } else row.appendChild($(`<span class="eqt chem">${fmt(p.trim() === '+' || p.trim() === '→' ? ' ' + p.trim() + ' ' : p)}</span>`));
    });
    host.appendChild($('<div class="hint-line">Подеси коефицијенте стрелицама ▲ ▼ (1 = не пише се).</div>'));
    host.appendChild(row); ctl.onReady(true);
    return {
      ready: () => true,
      check() {
        locked = true; let ok = true;
        slots.forEach((w, i) => { const g = vals[i] === ex.ans[i]; if (!g) ok = false; w.classList.add(g ? 'right' : 'wrong'); });
        return { ok, answer: ex.explain.replace('Уједначено: ', '') };
      },
      destroy() { },
    };
  };

  /* ----- повезивање ----- */
  PM.r_match = (ex, host, ctl) => {
    const n = ex.pairs.length; const lo = shuffle([...Array(n).keys()]); let ro = shuffle([...Array(n).keys()]);
    if (n > 2 && ro.every((v, i) => v === lo[i])) ro = ro.reverse();
    const wrap = $('<div class="match"><svg></svg><div class="col l"></div><div class="col r"></div></div>');
    const svg = wrap.querySelector('svg'), cl = wrap.querySelector('.col.l'), cr = wrap.querySelector('.col.r');
    const mk = (side, idx, col) => { const e = $(`<div class="mi" data-side="${side}" data-i="${idx}"><span>${ex.pairs[idx][side === 'l' ? 0 : 1]}</span><i class="dot"></i></div>`); col.appendChild(e); return e; };
    const L = lo.map(i => mk('l', i, cl)), Rr = ro.map(i => mk('r', i, cr));
    const all = [...L, ...Rr];
    host.appendChild($('<div class="hint-line">Додирни (или повуци) један појам, па његов пар са друге стране.</div>'));
    host.appendChild(wrap);
    let sel = null, drag = null, temp = null, mistakes = 0, doneN = 0; const links = [];
    const ns = 'http://www.w3.org/2000/svg';
    const dotPos = (el) => { const r = el.querySelector('.dot').getBoundingClientRect(), w = wrap.getBoundingClientRect(); return [r.left + r.width / 2 - w.left, r.top + r.height / 2 - w.top]; };
    const mkLine = (a, b, color) => { const l = document.createElementNS(ns, 'line'); l.setAttribute('stroke', color); l.setAttribute('stroke-width', '6'); l.setAttribute('stroke-linecap', 'round'); setLine(l, a, b); svg.appendChild(l); return l; };
    const setLine = (l, p, q) => { l.setAttribute('x1', p[0]); l.setAttribute('y1', p[1]); l.setAttribute('x2', q[0]); l.setAttribute('y2', q[1]); };
    const redraw = () => links.forEach(k => setLine(k.line, dotPos(k.a), dotPos(k.b)));
    const onResize = () => redraw(); addEventListener('resize', onResize);
    const clearSel = () => { all.forEach(x => x.classList.remove('sel')); sel = null; };
    const attempt = (x, y) => {
      if (x.dataset.side === y.dataset.side) return;
      const a = x.dataset.side === 'l' ? x : y, b = x.dataset.side === 'l' ? y : x;
      clearSel();
      if (a.dataset.i === b.dataset.i) {
        a.classList.add('done'); b.classList.add('done'); doneN++; PM.sfx.pair();
        const line = mkLine(dotPos(a), dotPos(b), '#58cc02'); links.push({ a, b, line });
        ctl.onMascot && ctl.onMascot('happy', 900);
        if (doneN === n) setTimeout(() => ctl.onComplete && ctl.onComplete(), 450);
      } else {
        mistakes++; a.classList.add('bad'); b.classList.add('bad'); PM.sfx.bad(); PM.vibrate(60);
        const line = mkLine(dotPos(a), dotPos(b), '#ff4b4b'); setTimeout(() => { line.remove(); a.classList.remove('bad'); b.classList.remove('bad'); }, 550);
        ctl.onMistake && ctl.onMistake();
      }
    };
    const down = (e) => {
      const el = e.target.closest('.mi'); if (!el || el.classList.contains('done')) return;
      e.preventDefault();
      if (sel && sel.dataset.side !== el.dataset.side) { attempt(sel, el); return; }
      clearSel(); sel = el; el.classList.add('sel'); PM.sfx.tap();
      drag = { el, moved: false };
      temp = mkLine(dotPos(el), dotPos(el), '#1cb0f6');
    };
    const move = (e) => {
      if (!drag) return; const w = wrap.getBoundingClientRect();
      const p = [e.clientX - w.left, e.clientY - w.top]; const s = dotPos(drag.el);
      if (Math.hypot(p[0] - s[0], p[1] - s[1]) > 8) drag.moved = true; setLine(temp, s, p);
    };
    const up = (e) => {
      if (!drag) return; const t = document.elementFromPoint(e.clientX, e.clientY); const tg = t && t.closest && t.closest('.mi');
      const d = drag; drag = null; if (temp) { temp.remove(); temp = null; }
      if (d.moved) { if (tg && !tg.classList.contains('done') && tg.dataset.side !== d.el.dataset.side) attempt(d.el, tg); else clearSel(); }
    };
    wrap.addEventListener('pointerdown', down); document.addEventListener('pointermove', move); document.addEventListener('pointerup', up);
    return {
      ready: () => doneN === n,
      check() { return { ok: true, perfect: mistakes === 0, noHeart: true, answer: '' }; },
      destroy() { removeEventListener('resize', onResize); document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); },
    };
  };
})(globalThis);
