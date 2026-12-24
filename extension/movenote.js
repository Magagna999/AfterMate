// I commenti alle partite modello iniziano con la mossa («2.f4: …»), che l'interfaccia mostra già
// a fianco: qui la si toglie per non leggerla due volte.
export function noteText(note, ply) {
  const num = Math.ceil(ply / 2), dots = ply % 2 ? '\\.(?!\\.)' : '(?:\\.\\.\\.|…)';
  const rest = note.replace(new RegExp(`^${num}${dots}\\s?[^\\s:]+:?\\s+(?:(?:and|e)\\s+)?`), '');
  return rest === note ? note : rest.charAt(0).toUpperCase() + rest.slice(1);
}
