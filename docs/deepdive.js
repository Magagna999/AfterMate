// Esercizi interattivi degli approfondimenti: scacchiera, «guarda» mossa per mossa e «prova tu».
// Nessuna libreria e nessun dato salvato: le posizioni sono già calcolate nella pagina.
(() => {
  const S = JSON.parse(document.getElementById('dd-text').textContent);
  const FILES = 'abcdefgh';
  const squares = (placement) => {
    const map = {};
    placement.split('/').forEach((row, r) => {
      let f = 0;
      for (const ch of row) {
        if (ch >= '1' && ch <= '8') f += +ch;
        else map[FILES[f++] + (8 - r)] = (ch === ch.toUpperCase() ? 'w' : 'b') + ch.toLowerCase();
      }
    });
    return map;
  };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

  function setup(box) {
    const d = JSON.parse(box.dataset.ex);
    const board = el('div', 'board play'), msg = el('p', 'msg'), why = el('p', 'why'), bar = el('div', 'bar');
    msg.setAttribute('role', 'status');
    let i = d.from, trying = false, pick = null, timer = null;
    const mine = () => (i % 2 === 0) === (d.first === d.side);   // tocca a chi si esercita
    const button = (label, fn, name) => { const b = el('button', 'btn alt mini', label); b.type = 'button'; if (name) b.setAttribute('aria-label', name); b.addEventListener('click', fn); bar.append(b); };
    const stop = () => { clearTimeout(timer); pick = null; };

    function draw() {
      const at = squares(d.pos[i]), flip = d.side === 'b';
      board.textContent = '';
      for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
        const x = flip ? 7 - f : f, y = flip ? r : 7 - r, sq = FILES[x] + (y + 1), p = at[sq];
        const c = el('button', (x + y) % 2 ? 'l' : 'd'); c.type = 'button'; c.dataset.sq = sq;
        c.setAttribute('aria-label', sq + (p ? ' ' + S.pieces[p[1]] + ' ' + S[p[0]] : ''));
        if (p) { const im = el('img'); im.src = 'pieces/' + p + '.svg'; im.alt = ''; c.append(im); }
        if (pick === sq) c.classList.add('sel');
        board.append(c);
      }
    }
    const played = () => d.san.slice(0, i).map((m, k) => ((k + d.offset) % 2 ? '' : (k + d.offset) / 2 + 1 + '.') + (k === 0 && d.offset % 2 ? Math.ceil(d.offset / 2) + '...' : '') + m).join(' ');
    function say(text) { msg.textContent = text || played(); why.textContent = (i && d.why?.[i - 1]) || ''; }
    function advance(text) {
      i++; pick = null; draw();
      if (!trying) return say(text);
      if (i >= d.san.length) { trying = false; return say(S.done); }
      say(text || (mine() ? S.turn : ''));
      if (!mine()) timer = setTimeout(() => advance(), 550);
    }
    function reset(toTry) {
      stop(); trying = toTry; i = d.from; draw();
      if (!toTry) return say();
      say(mine() ? S.turn : '');
      if (!mine()) timer = setTimeout(() => advance(), 550);
    }

    board.addEventListener('click', (e) => {
      const c = e.target.closest('button'); if (!c || !trying || !mine()) return;
      const sq = c.dataset.sq, own = (squares(d.pos[i])[sq] || ' ')[0] === d.side;
      if (own) { pick = pick === sq ? null : sq; draw(); board.querySelector(`[data-sq="${sq}"]`).focus(); return; }
      if (!pick) return;
      const move = pick + sq;
      if (move === d.uci[i]) advance(d.san.length - i > 1 ? '' : S.done);
      else if ((d.also || []).includes(move)) advance(S.also + ' ' + d.san[i]);
      else { pick = null; draw(); say(d.wrong || S.wrong); }
    });
    button('⏮', () => reset(false), S.start);
    button('◀', () => { stop(); trying = false; if (i > 0) i--; draw(); say(); }, S.prev);
    button('▶', () => { stop(); if (i >= d.san.length) return; if (trying) return advance(); i++; draw(); say(); }, S.next);
    button(S.try, () => reset(true));
    box.textContent = '';
    box.append(board, bar, msg, why);
    reset(false);
  }

  for (const det of document.querySelectorAll('details.exd')) det.addEventListener('toggle', () => {
    const box = det.querySelector('[data-ex]');
    if (det.open && !box.firstElementChild?.classList.contains('board')) setup(box);
  });
  document.documentElement.classList.add('js');
})();
