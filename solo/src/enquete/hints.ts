/** Aide expliquée : déductions humaines, vérifiées par le solveur. N'affirme que des faits valides pour l'état réel de la grille. */
import { cellName, clueText, clueVars, key, makeBoard, murderer, solve, unaryDomains, type Cell, type Puzzle } from './engine';

export interface PlayState { placed: (Cell | null)[]; crosses: boolean[][] }

export interface Hint {
  kind: 'error' | 'single' | 'line' | 'cross' | 'contradiction' | 'murder' | 'stuck';
  where: string;      // 1. où regarder
  deduction: string;  // 2. la déduction en une phrase
  action: string;     // 3. ce qu'il faut faire
  why: string[];      // « pourquoi ? » : les faits utilisés
  highlight: Cell[];
  place?: { person: number; cell: Cell };
  cross?: Cell[];
}

const same = (a: Cell, b: Cell) => a[0] === b[0] && a[1] === b[1];

export function nextHint(p: Puzzle, st: PlayState): Hint {
  const nm = (i: number) => p.people[i].name;
  const b = makeBoard(p);
  const n = p.n;

  // 0. Erreurs d'abord
  for (let i = 0; i < p.people.length; i++) {
    const q = st.placed[i];
    if (q && !same(q, p.solution[i])) {
      return { kind: 'error', where: `Regarde ${nm(i)} en ${cellName(q[0], q[1])}.`, deduction: `${nm(i)} n'est pas à cet endroit : il y a une erreur dans la grille.`,
        action: `Retire ${nm(i)} de cette case avant de continuer.`, why: [`Avec ${nm(i)} ici, les indices ne peuvent plus être tous respectés.`], highlight: [q] };
    }
  }
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (st.crosses[r][c] && p.solution.some((s) => s[0] === r && s[1] === c)) {
      return { kind: 'error', where: `Regarde la croix en ${cellName(r, c)}.`, deduction: 'Quelqu\'un se trouve bien sur cette case : la croix est fausse.',
        action: 'Enlève cette croix.', why: ['Une croix veut dire « personne ici » ; or cette case est occupée dans la solution.'], highlight: [[r, c]] };
    }
  }

  const placedIdx = p.people.map((_, i) => i).filter((i) => st.placed[i]);
  const open = p.people.map((_, i) => i).filter((i) => !st.placed[i]);
  if (!open.length) {
    const m = murderer(p);
    return { kind: 'murder', where: `Regarde la pièce « ${p.roomNames[p.rooms[p.solution[p.victim][0]][p.solution[p.victim][1]]]} ».`,
      deduction: `La victime, ${nm(p.victim)}, n'est avec personne d'autre que ${nm(m)} : c'est le meurtrier${p.people[m].g === 'F' ? 'e' : ''}.`,
      action: `Désigne ${nm(m)}.`, why: ['Règle : la pièce de la victime contient exactement 2 personnes, elle et le meurtrier.'], highlight: [p.solution[m], p.solution[p.victim]] };
  }

  const rowBusy = new Array<boolean>(n).fill(false), colBusy = new Array<boolean>(n).fill(false);
  const taken = new Set<string>();
  for (const i of placedIdx) { const q = st.placed[i]!; rowBusy[q[0]] = colBusy[q[1]] = true; taken.add(key(q[0], q[1])); }
  const doms = unaryDomains(p, b);
  const avail = p.people.map((_, i) => st.placed[i] ? [] : doms[i].filter(([r, c]) => !rowBusy[r] && !colBusy[c] && !st.crosses[r][c] && !taken.has(key(r, c))));
  const union = new Set<string>(); open.forEach((i) => avail[i].forEach(([r, c]) => union.add(key(r, c))));
  const cluesOf = (i: number) => p.clues.filter((c) => { const v = clueVars(c); return v !== null && v.length === 1 && v[0] === i; }).map((c) => clueText(p, c));
  const busyFacts = () => placedIdx.map((i) => `${nm(i)} est déjà placé${p.people[i].g === 'F' ? 'e' : ''} en ${cellName(st.placed[i]![0], st.placed[i]![1])} : sa ligne et sa colonne sont prises.`);

  // 1. Une personne n'a plus qu'une case
  for (const i of open) {
    if (avail[i].length === 1) {
      const cell = avail[i][0];
      return { kind: 'single', where: `Regarde ${nm(i)} et ses indices.`, deduction: `Toutes les autres cases possibles de ${nm(i)} sont exclues : il ne reste que ${cellName(cell[0], cell[1])}.`,
        action: `Place ${nm(i)} en ${cellName(cell[0], cell[1])}.`, why: [...cluesOf(i), ...busyFacts(), 'Objets non occupables, croix et murs ont été pris en compte.'], highlight: [cell], place: { person: i, cell } };
    }
  }

  // 2. Une ligne ou une colonne n'a plus qu'une case libre
  const lines: { label: string; cells: Cell[] }[] = [];
  for (let r = 0; r < n; r++) if (!rowBusy[r]) lines.push({ label: `la ligne ${r + 1}`, cells: Array.from({ length: n }, (_, c) => [r, c] as Cell) });
  for (let c = 0; c < n; c++) if (!colBusy[c]) lines.push({ label: `la colonne ${c + 1}`, cells: Array.from({ length: n }, (_, r) => [r, c] as Cell) });
  for (const ln of lines) {
    const free = ln.cells.filter(([r, c]) => union.has(key(r, c)));
    if (free.length !== 1) continue;
    const [r, c] = free[0];
    const isRow = ln.label.includes('ligne');
    const extra: Cell[] = [];
    for (let k = 0; k < n; k++) { const x: Cell = isRow ? [k, c] : [r, k]; if (!same(x, free[0]) && !st.crosses[x[0]][x[1]] && union.has(key(x[0], x[1]))) extra.push(x); }
    if (!extra.length) continue;
    return { kind: 'line', where: `Regarde ${ln.label}.`, deduction: `${ln.label[0].toUpperCase()}${ln.label.slice(1)} doit contenir quelqu'un, et une seule case reste possible : ${cellName(r, c)}. Elle est donc occupée, même si on ignore par qui.`,
      action: `Barre les autres cases de ${isRow ? 'sa colonne' : 'sa ligne'} (${extra.map(([a, d]) => cellName(a, d)).join(', ')}) : cette personne prend déjà ${isRow ? 'la colonne' : 'la ligne'}.`,
      why: [`Chaque ligne et chaque colonne contient exactement une personne.`, `Dans ${ln.label}, les autres cases sont barrées, prises ou impossibles pour tout le monde.`], highlight: [free[0]], cross: extra };
  }

  // 3. Croisement : toutes les cases d'une personne partagent une ligne/colonne avec X
  for (const i of open) {
    const D = avail[i];
    if (D.length < 2) continue;
    const out: Cell[] = [];
    for (const key0 of union) {
      const [r, c] = key0.split(',').map(Number) as Cell;
      if (D.some((d) => same(d, [r, c])) || st.crosses[r][c]) continue;
      if (D.every(([dr, dc]) => dr === r || dc === c)) out.push([r, c]);
    }
    if (out.length) {
      return { kind: 'cross', where: `Regarde les cases possibles de ${nm(i)} : ${D.map(([r, c]) => cellName(r, c)).join(', ')}.`,
        deduction: `Quelle que soit la case de ${nm(i)}, elle partage une ligne ou une colonne avec ${out.map(([r, c]) => cellName(r, c)).join(', ')} : personne ne peut s'y trouver.`,
        action: `Barre ${out.map(([r, c]) => cellName(r, c)).join(', ')}.`, why: [...cluesOf(i), 'Une ligne et une colonne ne contiennent qu\'une personne.'], highlight: D, cross: out };
    }
  }

  // 4. Hypothèse menant à une contradiction
  const fixed: Record<number, Cell> = {}; placedIdx.forEach((i) => { fixed[i] = st.placed[i]!; });
  const banned = new Set<string>(); st.crosses.forEach((row, r) => row.forEach((x, c) => { if (x) banned.add(key(r, c)); }));
  const bad = (i: number, cell: Cell) => solve(p, { limit: 1, fixed: { ...fixed, [i]: cell }, banned }).length === 0;
  // 4a. Une case qui mène à une contradiction pour toutes les personnes qui pourraient l'occuper : croix
  for (const key0 of union) {
    const [r, c] = key0.split(',').map(Number) as Cell;
    const cands = open.filter((i) => avail[i].some((d) => same(d, [r, c])));
    if (cands.length && cands.every((i) => bad(i, [r, c]))) {
      return { kind: 'contradiction', where: `Regarde la case ${cellName(r, c)}.`,
        deduction: `Quelle que soit la personne qu'on y mettrait (${cands.map(nm).join(', ')}), on arrive à une contradiction avec les indices ou avec la règle de la pièce de la victime : la case est vide.`,
        action: `Barre ${cellName(r, c)}.`, why: ['Hypothèse : on y place quelqu\'un, puis on cherche qui peut occuper les autres lignes et colonnes : il manque toujours une case valide.'], highlight: [[r, c]], cross: [[r, c]] };
    }
  }
  // 4b. Une personne dont toutes les cases sauf une mènent à une contradiction
  for (const i of [...open].sort((a, z) => avail[a].length - avail[z].length)) {
    const good = avail[i].filter((cell) => !bad(i, cell));
    if (good.length === 1) {
      const cell = good[0];
      return { kind: 'contradiction', where: `Regarde ${nm(i)} et ses cases possibles : ${avail[i].map(([r, c]) => cellName(r, c)).join(', ')}.`,
        deduction: `En essayant chaque case, toutes sauf ${cellName(cell[0], cell[1])} mènent à une contradiction : ${nm(i)} ne peut être qu'en ${cellName(cell[0], cell[1])}.`,
        action: `Place ${nm(i)} en ${cellName(cell[0], cell[1])}.`,
        why: [...cluesOf(i), 'Pour chaque autre case : on y place la personne, et on ne peut plus remplir la grille (ligne ou colonne sans case valide, ou pièce de la victime qui n\'a pas 2 personnes).'], highlight: avail[i], place: { person: i, cell } };
    }
  }
  return { kind: 'stuck', where: 'Relis les indices des personnes non placées.', deduction: 'Aucune déduction simple n\'est disponible.', action: 'Essaie de noter des candidats au crayon.', why: [], highlight: [] };
}
