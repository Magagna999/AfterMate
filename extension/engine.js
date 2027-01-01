// Wrapper UCI per Stockfish (WASM) eseguito in un Web Worker.
const START_LIMIT = 90000, MARGIN = 30000;   // avvio (il motore completo pesa ~99 MB) e margine oltre il tempo chiesto per una mossa
const engineError = (msg) => Object.assign(new Error(msg), { name: 'EngineError' });
export class Engine {
  constructor(full = false, hash = full ? 128 : 64) {
    // Stockfish 19 (WASM, thread singolo, rete NNUE integrata). Di serie: versione "lite" (~2 MB).
    // Per la versione "full" (più forte, ~99 MB) copia stockfish-19-single.js/.wasm in engine/ e passa full=true.
    this.full = !!full;
    this.hash = hash;
    this.w = new Worker(chrome.runtime.getURL(full ? 'engine/stockfish-19-single.js' : 'engine/stockfish-19-lite-single.js'));
    this.listeners = new Set();
    this.w.onmessage = (e) => this.listeners.forEach((l) => l(String(e.data)));
    this.failed = new Promise((_, reject) => { this._fail = reject; this.w.onerror = () => reject(engineError('Stockfish non disponibile')); });
    this.failed.catch(() => {});
    this.ready = this._init();
    this.ready.catch(() => {});
  }
  send(c) { this.w.postMessage(c); }
  // Conta solo il tempo a pannello visibile: sul telefono in secondo piano il motore è fermo, non bloccato.
  _wait(pred, limit) {
    let timer = 0;
    return Promise.race([this.failed, new Promise((res, reject) => {
      const l = (line) => { const r = pred(line); if (r !== undefined) { this.listeners.delete(l); res(r); } };
      this.listeners.add(l);
      let left = limit;
      timer = setInterval(() => {
        if (globalThis.document?.hidden || (left -= 1000) > 0) return;
        const e = engineError('Stockfish non risponde');
        reject(e); this.destroy(e);
      }, 1000);
    })]).finally(() => clearInterval(timer));
  }
  async _init() {
    this.send('uci');
    await this._wait((l) => (l === 'uciok' ? true : undefined), START_LIMIT);
    this.send(`setoption name Hash value ${this.hash}`);
    this.send('setoption name MultiPV value 3');
    this.send('isready');
    await this._wait((l) => (l === 'readyok' ? true : undefined), START_LIMIT);
  }
  // Ritorna [{cp, mate, pv:[uci..], depth}] ordinate per MultiPV; punteggio dal punto di vista di chi muove.
  async analyze(fen, movetime = 500) {
    await this.ready;
    const lines = {};
    const l = (line) => {
      if (!line.startsWith('info') || !line.includes(' pv ')) return;
      const g = (re) => { const m = line.match(re); return m ? m[1] : null; };
      const idx = +(g(/multipv (\d+)/) || 1);
      const cp = g(/score cp (-?\d+)/), mate = g(/score mate (-?\d+)/);
      lines[idx] = {
        cp: mate !== null ? (mate > 0 ? 1 : -1) * (10000 - Math.abs(+mate) * 10) : +cp,
        mate: mate !== null ? +mate : null,
        depth: +g(/depth (\d+)/),
        pv: line.split(' pv ')[1].trim().split(' ').filter((t) => /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(t)),
      };
    };
    this.listeners.add(l);
    this.send('position fen ' + fen);
    this.send('go movetime ' + movetime);
    await this._wait((x) => (x.startsWith('bestmove') ? true : undefined), movetime + MARGIN);
    this.listeners.delete(l);
    return Object.keys(lines).sort((a, b) => a - b).map((k) => lines[k]);
  }
  // Una sola mossa per la partita contro il computer (usare un motore dedicato: cambia le opzioni UCI).
  // Con `elo` la forza è limitata da Stockfish (UCI_Elo, minimo 1320); altrimenti vale «Skill Level».
  async bestMove(fen, { skill = 20, elo, depth, movetime = 500 } = {}) {
    await this.ready;
    this.send('setoption name MultiPV value 1');
    this.send('setoption name UCI_LimitStrength value ' + !!elo);
    if (elo) this.send('setoption name UCI_Elo value ' + elo);
    this.send('setoption name Skill Level value ' + skill);
    this.send('position fen ' + fen);
    this.send(depth ? 'go depth ' + depth : 'go movetime ' + movetime);
    return this._wait((l) => (l.startsWith('bestmove') ? l.split(' ')[1] : undefined), (depth ? 60000 : movetime) + MARGIN);
  }
  stop() { this.send('stop'); }
  // Chi stava aspettando una risposta riceve un errore: un Worker terminato non risponde più e l'attesa non finirebbe mai.
  destroy(why = new Error('motore chiuso')) { this.w.terminate(); this.listeners.clear(); this._fail(why); }
}
