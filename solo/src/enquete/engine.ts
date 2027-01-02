/** Moteur d'« Enquête en grille » : modèle, évaluation des indices, solveur. Aucune dépendance à l'interface. */
export type Cell = [number, number]; // [ligne, colonne], 0-based (L1C1 = [0,0], nord/ouest)
export type Gender = 'F' | 'H';
export type Kind = 'fauteuil' | 'tapis' | 'lit' | 'table' | 'tv' | 'plante' | 'etagere' | 'carton' | 'caisse';

export const KINDS: Record<Kind, { occupiable: boolean; un: string; emoji: string }> = {
  fauteuil: { occupiable: true, un: 'un fauteuil', emoji: '🛋️' },
  tapis: { occupiable: true, un: 'un tapis', emoji: '🟪' },
  lit: { occupiable: true, un: 'un lit', emoji: '🛏️' },
  table: { occupiable: false, un: 'une table', emoji: '🍽️' },
  tv: { occupiable: false, un: 'une télé', emoji: '📺' },
  plante: { occupiable: false, un: 'une plante', emoji: '🪴' },
  etagere: { occupiable: false, un: 'une étagère', emoji: '📚' },
  carton: { occupiable: false, un: 'un carton', emoji: '📦' },
  caisse: { occupiable: false, un: 'une caisse', emoji: '🧰' },
};

export interface Person { name: string; g: Gender }
export interface Obj { kind: Kind; cells: Cell[] }
/** Fenêtre sur le mur extérieur : touche 1 ou 2 cases consécutives du bord `side`, à partir de l'index `from`. */
export interface Win { side: 'N' | 'S' | 'E' | 'W'; from: number; len: number }

export type Clue =
  | { t: 'next' | 'on' | 'objInRoom' | 'aloneOn'; who: number; kind: Kind }
  | { t: 'window' | 'alone'; who: number }
  | { t: 'room'; who: number; room: number }
  | { t: 'row' | 'col'; who: number; k: number }
  | { t: 'north' | 'south' | 'west' | 'east'; who: number; of: number }
  | { t: 'offset'; who: number; of: number; dr: number; dc: number }
  | { t: 'diag'; who: number; of: number[] } // même diagonale que l'un de ceux-là (« ou »)
  | { t: 'aloneWith'; who: number; with: number }
  | { t: 'roomExact'; who: number; others: number[] }
  | { t: 'noGender'; who: number; g: Gender }
  | { t: 'not'; c: Clue };

export interface Puzzle {
  id: string; titre: string; niveau: number; n: number;
  rooms: number[][]; roomNames: string[];
  objects: Obj[]; windows: Win[];
  people: Person[]; victim: number;
  clues: Clue[];
  noEmptyRoom?: boolean;
  solution: Cell[];
}

export interface Board {
  n: number; roomOf: number[][]; objAt: (Kind | null)[][]; occ: boolean[][]; win: boolean[][];
}

export function windowCells(w: Win, n: number): Cell[] {
  const out: Cell[] = [];
  for (let i = 0; i < w.len; i++) {
    const k = w.from + i;
    out.push(w.side === 'N' ? [0, k] : w.side === 'S' ? [n - 1, k] : w.side === 'W' ? [k, 0] : [k, n - 1]);
  }
  return out;
}

export function makeBoard(p: Puzzle): Board {
  const n = p.n;
  const objAt: (Kind | null)[][] = Array.from({ length: n }, () => Array<Kind | null>(n).fill(null));
  for (const o of p.objects) for (const [r, c] of o.cells) objAt[r][c] = o.kind;
  const occ = objAt.map((row) => row.map((k) => k === null || KINDS[k].occupiable));
  const win = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  for (const w of p.windows) for (const [r, c] of windowCells(w, n)) win[r][c] = true;
  return { n, roomOf: p.rooms, objAt, occ, win };
}

const DIRS: Cell[] = [[-1, 0], [1, 0], [0, -1], [0, 1]];

/** Personnes (indices) concernées par un indice ; `null` = dépend de toutes les personnes (contenu de pièce). */
export function clueVars(c: Clue): number[] | null {
  switch (c.t) {
    case 'next': case 'on': case 'window': case 'room': case 'row': case 'col': return [c.who];
    case 'north': case 'south': case 'west': case 'east': case 'offset': return [c.who, c.of];
    case 'diag': return [c.who, ...c.of];
    case 'not': return clueVars(c.c);
    default: return null;
  }
}

export function clueSubject(c: Clue): number { return c.t === 'not' ? clueSubject(c.c) : c.who; }

/** Évalue un indice ; `pos[i]` est la case de la personne i (seules celles de `clueVars` sont lues, sauf indices de pièce). */
export function evalClue(b: Board, people: Person[], c: Clue, pos: (Cell | undefined)[]): boolean {
  const [r, col] = c.t === 'not' ? [0, 0] : pos[c.who]!;
  const room = c.t === 'not' ? -1 : b.roomOf[r][col];
  const inRoom = (): number[] => people.map((_, i) => i).filter((i) => pos[i] && b.roomOf[pos[i]![0]][pos[i]![1]] === room);
  switch (c.t) {
    case 'not': return !evalClue(b, people, c.c, pos);
    case 'next': return DIRS.some(([dr, dc]) => {
      const rr = r + dr, cc = col + dc;
      return rr >= 0 && cc >= 0 && rr < b.n && cc < b.n && b.roomOf[rr][cc] === room && b.objAt[rr][cc] === c.kind;
    });
    case 'on': return b.objAt[r][col] === c.kind;
    case 'window': return b.win[r][col];
    case 'room': return room === c.room;
    case 'row': return r === c.k;
    case 'col': return col === c.k;
    case 'north': return r < pos[c.of]![0];
    case 'south': return r > pos[c.of]![0];
    case 'west': return col < pos[c.of]![1];
    case 'east': return col > pos[c.of]![1];
    case 'offset': return r === pos[c.of]![0] + c.dr && col === pos[c.of]![1] + c.dc;
    case 'diag': return c.of.some((o) => Math.abs(r - pos[o]![0]) === Math.abs(col - pos[o]![1]));
    case 'alone': return inRoom().length === 1;
    case 'aloneWith': { const m = inRoom(); return m.length === 2 && m.includes(c.with); }
    case 'roomExact': { const m = inRoom(); return m.length === c.others.length + 1 && c.others.every((o) => m.includes(o)); }
    case 'objInRoom': {
      for (let i = 0; i < b.n; i++) for (let j = 0; j < b.n; j++) if (b.roomOf[i][j] === room && b.objAt[i][j] === c.kind) return true;
      return false;
    }
    case 'noGender': return inRoom().every((i) => people[i].g !== c.g);
    case 'aloneOn': {
      if (b.objAt[r][col] !== c.kind) return false;
      return people.every((_, i) => i === c.who || !pos[i] || b.objAt[pos[i]![0]][pos[i]![1]] !== c.kind);
    }
  }
}

// ---------- Texte français généré à partir des indices ----------
const de = (un: string) => un.replace(/^un /, "d'un ").replace(/^une /, "d'une ");
export const cellName = (r: number, c: number) => `L${r + 1}C${c + 1}`;

export function clueText(p: Puzzle, c: Clue): string {
  const nm = (i: number) => p.people[i].name;
  const f = (i: number) => p.people[i].g === 'F';
  switch (c.t) {
    case 'not': return negate(p, c.c);
    case 'next': return `${nm(c.who)} était à côté ${de(KINDS[c.kind].un)}.`;
    case 'on': return `${nm(c.who)} était ${onWhat(p, c.who, c.kind)}.`;
    case 'window': return `${nm(c.who)} était devant une fenêtre.`;
    case 'room': return `${nm(c.who)} était dans la pièce « ${p.roomNames[c.room]} ».`;
    case 'row': return `${nm(c.who)} était sur la ligne ${c.k + 1}.`;
    case 'col': return `${nm(c.who)} était sur la colonne ${c.k + 1}.`;
    case 'north': return `${nm(c.who)} était plus au nord que ${nm(c.of)}.`;
    case 'south': return `${nm(c.who)} était plus au sud que ${nm(c.of)}.`;
    case 'west': return `${nm(c.who)} était plus à l'ouest que ${nm(c.of)}.`;
    case 'east': return `${nm(c.who)} était plus à l'est que ${nm(c.of)}.`;
    case 'offset': {
      const parts: string[] = [];
      if (c.dc) parts.push(`${Math.abs(c.dc)} colonne${Math.abs(c.dc) > 1 ? 's' : ''} à l'${c.dc < 0 ? 'ouest' : 'est'}`);
      if (c.dr) parts.push(`${Math.abs(c.dr)} ligne${Math.abs(c.dr) > 1 ? 's' : ''} au ${c.dr < 0 ? 'nord' : 'sud'}`);
      return `${nm(c.who)} était ${parts.join(' et ')} de ${nm(c.of)}.`;
    }
    case 'diag': return `${nm(c.who)} était sur la même diagonale que ${c.of.map(nm).join(' ou que ')}.`;
    case 'alone': return `${nm(c.who)} était ${f(c.who) ? 'seule' : 'seul'} dans sa pièce.`;
    case 'aloneWith': return `${nm(c.who)} était ${f(c.who) ? 'seule' : 'seul'} avec ${nm(c.with)}.`;
    case 'roomExact': return `${nm(c.who)} était dans une pièce avec exactement ${c.others.map(nm).join(' et ')} (et personne d'autre).`;
    case 'objInRoom': return `Il y avait ${KINDS[c.kind].un} dans la pièce de ${nm(c.who)}.`;
    case 'noGender': return `${c.g === 'F' ? 'Aucune femme' : 'Aucun homme'} dans la pièce de ${nm(c.who)}.`;
    case 'aloneOn': return `${nm(c.who)} était ${f(c.who) ? 'la seule personne' : 'la seule personne'} sur ${KINDS[c.kind].un}.`;
  }
}
function onWhat(p: Puzzle, who: number, k: Kind): string {
  const a = p.people[who].g === 'F' ? 'assise' : 'assis';
  return k === 'fauteuil' ? `${a} dans un fauteuil` : k === 'lit' ? 'dans un lit' : k === 'tapis' ? 'sur un tapis' : `sur ${KINDS[k].un}`;
}
function negate(p: Puzzle, c: Clue): string {
  const nm = (i: number) => p.people[i].name;
  switch (c.t) {
    case 'on': return `${nm(c.who)} n'était pas ${onWhat(p, c.who, c.kind)}.`;
    case 'next': return `${nm(c.who)} n'était pas à côté ${de(KINDS[c.kind].un)}.`;
    case 'window': return `${nm(c.who)} n'était pas devant une fenêtre.`;
    case 'room': return `${nm(c.who)} n'était pas dans la pièce « ${p.roomNames[c.room]} ».`;
    case 'diag': return `${nm(c.who)} n'était sur la même diagonale ni que ${c.of.map(nm).join(' ni que ')}.`;
    default: return `Non : ${clueText(p, c)}`;
  }
}

// ---------- Solveur (retour arrière, s'arrête à `limit` solutions) ----------
export interface SolveOpts { limit?: number; fixed?: Record<number, Cell>; banned?: Set<string> }
export const key = (r: number, c: number) => `${r},${c}`;

/** Cases possibles de chaque personne d'après ses seuls indices (et les cases occupables). */
export function unaryDomains(p: Puzzle, b = makeBoard(p), clues = p.clues): Cell[][] {
  return p.people.map((_, i) => {
    const mine = clues.filter((c) => { const v = clueVars(c); return v !== null && v.every((x) => x === i); });
    const out: Cell[] = [];
    for (let r = 0; r < b.n; r++) for (let c = 0; c < b.n; c++) {
      if (!b.occ[r][c]) continue;
      const pos: (Cell | undefined)[] = []; pos[i] = [r, c];
      if (mine.every((cl) => evalClue(b, p.people, cl, pos))) out.push([r, c]);
    }
    return out;
  });
}

export function solve(p: Puzzle, opts: SolveOpts = {}, clues: Clue[] = p.clues): Cell[][] {
  const limit = opts.limit ?? 2;
  const b = makeBoard(p);
  const np = p.people.length;
  const doms = unaryDomains(p, b, clues).map((d, i) => {
    const fx = opts.fixed?.[i];
    return d.filter(([r, c]) => (!fx || (fx[0] === r && fx[1] === c)) && !opts.banned?.has(key(r, c)));
  });
  const order = [...Array(np).keys()].sort((x, y) => doms[x].length - doms[y].length);
  const at = new Map<number, number>(); order.forEach((pi, k) => at.set(pi, k));
  // indices relationnels : vérifiés dès que toutes leurs personnes sont placées
  const groups: Clue[][] = order.map(() => []);
  for (const cl of clues) {
    const v = clueVars(cl);
    if (v !== null && v.length === 1) continue; // déjà dans les domaines
    const last = v === null ? np - 1 : Math.max(...v.map((x) => at.get(x)!));
    groups[last].push(cl);
  }
  const sols: Cell[][] = [];
  const pos: (Cell | undefined)[] = Array(np).fill(undefined);
  const rowUsed = Array<boolean>(b.n).fill(false), colUsed = Array<boolean>(b.n).fill(false);
  const rec = (k: number) => {
    if (sols.length >= limit) return;
    if (k === np) {
      const counts = new Array<number>(p.roomNames.length).fill(0);
      for (const q of pos) counts[b.roomOf[q![0]][q![1]]]++;
      if (counts[b.roomOf[pos[p.victim]![0]][pos[p.victim]![1]]] !== 2) return;
      if (p.noEmptyRoom && counts.some((x) => x === 0)) return;
      sols.push(pos.map((q) => [q![0], q![1]] as Cell));
      return;
    }
    const pi = order[k];
    for (const cell of doms[pi]) {
      if (rowUsed[cell[0]] || colUsed[cell[1]]) continue;
      pos[pi] = cell; rowUsed[cell[0]] = colUsed[cell[1]] = true;
      if (groups[k].every((cl) => evalClue(b, p.people, cl, pos))) rec(k + 1);
      rowUsed[cell[0]] = colUsed[cell[1]] = false; pos[pi] = undefined;
      if (sols.length >= limit) return;
    }
  };
  rec(0);
  return sols;
}

/** Le meurtrier : l'autre personne de la pièce de la victime (selon la solution). */
export function murderer(p: Puzzle, sol: Cell[] = p.solution): number {
  const room = p.rooms[sol[p.victim][0]][sol[p.victim][1]];
  return sol.findIndex((c, i) => i !== p.victim && p.rooms[c[0]][c[1]] === room);
}
