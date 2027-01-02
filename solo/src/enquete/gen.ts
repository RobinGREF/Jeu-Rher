/** Générateur hors ligne des énigmes du catalogue : `npx tsx src/enquete/gen.ts > src/enquete/generated.ts`. */
import { clueVars, evalClue, KINDS, makeBoard, solve, windowCells, type Cell, type Clue, type Kind, type Obj, type Person, type Puzzle, type Win } from './engine';

const rngOf = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const F = ['Ana', 'Chloé', 'Inès', 'Léa', 'Manon', 'Nora', 'Jade', 'Zoé', 'Emma'];
const H = ['Bruno', 'Hugo', 'Paul', 'Théo', 'Karim', 'Yanis', 'Denis', 'Samy', 'Rémi'];
const ROOMS = ['Cuisine', 'Salon', 'Chambre', 'Bureau', 'Garage', 'Cave', 'Véranda', 'Atelier', 'Grenier'];
const TITRES = ['Dîner à la villa', 'Le dernier verre', 'Panne de courant', 'Le testament', 'Nuit d\'orage', 'La soirée de Victor', 'Le week-end au manoir', 'Crime au vernissage', 'Le vieux moulin', 'Fête surprise', 'Le carnet noir', 'L\'invité de minuit'];

function gen(n: number, seed: number, idx: number): Puzzle | null {
  const rnd = rngOf(seed);
  const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)];
  const shuffle = <T,>(a: T[]) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  // pièces : régions connexes
  const k = Math.min(ROOMS.length, n <= 4 ? 3 : n <= 5 ? 4 : n <= 6 ? 5 : n <= 7 ? 5 : n <= 8 ? 6 : 7);
  const rooms = Array.from({ length: n }, () => Array<number>(n).fill(-1));
  const all: Cell[] = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) all.push([r, c]);
  shuffle(all).slice(0, k).forEach(([r, c], i) => { rooms[r][c] = i; });
  for (;;) {
    const fr: [number, number, number][] = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (rooms[r][c] < 0)
      for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const rr = r + dr, cc = c + dc; if (rr >= 0 && cc >= 0 && rr < n && cc < n && rooms[rr][cc] >= 0) fr.push([r, c, rooms[rr][cc]]); }
    if (!fr.length) break;
    const [r, c, id] = pick(fr); rooms[r][c] = id;
  }
  // solution
  const cols = shuffle([...Array(n).keys()]);
  const genders = shuffle(Array.from({ length: n }, (_, i) => (i % 2 ? 'F' : 'H') as 'F' | 'H'));
  const fN = shuffle(F), hN = shuffle(H);
  const people: Person[] = genders.map((g) => ({ g, name: '' }));
  const vict = people.findIndex((_, i) => true); void vict;
  const solution: Cell[] = people.map((_, i) => [i, cols[i]] as Cell);
  const roomCount = new Array(k).fill(0); for (const [r, c] of solution) roomCount[rooms[r][c]]++;
  const vc = shuffle(people.map((_, i) => i)).filter((i) => roomCount[rooms[solution[i][0]][solution[i][1]]] === 2);
  if (!vc.length) return null;
  const victim = vc[0];
  let fi = 0, hi = 0;
  people.forEach((p, i) => { p.name = i === victim ? (p.g === 'F' ? 'Violette' : 'Victor') : p.g === 'F' ? fN[fi++] : hN[hi++]; });
  // objets
  const solSet = new Set(solution.map(([r, c]) => `${r},${c}`));
  const used = new Set<string>(); const objects: Obj[] = [];
  const kinds = Object.keys(KINDS) as Kind[];
  const want = Math.round(n * 1.3) + 1;
  for (let tries = 0; objects.length < want && tries < 200; tries++) {
    const kind = tries < 3 ? (['fauteuil', 'lit', 'tapis'] as Kind[])[tries] : pick(kinds);
    const [r, c] = pick(all);
    let cells: Cell[] = [[r, c]];
    if (kind === 'lit' || kind === 'tapis') { const [dr, dc] = pick([[0, 1], [1, 0]]); cells = [[r, c], [r + dr, c + dc]]; }
    if (cells.some(([a, b]) => a >= n || b >= n || used.has(`${a},${b}`) || rooms[a][b] !== rooms[r][c])) continue;
    if (!KINDS[kind].occupiable && cells.some(([a, b]) => solSet.has(`${a},${b}`))) continue;
    cells.forEach(([a, b]) => used.add(`${a},${b}`)); objects.push({ kind, cells });
  }
  const windows: Win[] = []; const wc = 1 + Math.floor(rnd() * Math.ceil(n / 2));
  for (let i = 0; i < wc; i++) { const len = rnd() < 0.4 && n > 2 ? 2 : 1; windows.push({ side: pick(['N', 'S', 'E', 'W'] as const), from: Math.floor(rnd() * (n - len + 1)), len }); }
  const p: Puzzle = {
    id: `e${idx}`, titre: TITRES[idx % TITRES.length], niveau: n - 3, n, rooms, roomNames: ROOMS.slice(0, k).sort(() => 0).map((x) => x),
    objects, windows, people, victim, clues: [], solution,
    noEmptyRoom: roomCount.every((x: number) => x > 0) && rnd() < 0.5 ? true : undefined,
  };
  const b = makeBoard(p);
  // réservoir d'indices vrais sur la solution
  const T = (c: Clue) => evalClue(b, people, c, solution);
  const easy: Clue[] = [], hard: Clue[] = [];
  const oth = (i: number) => people.map((_, j) => j).filter((j) => j !== i);
  for (let i = 0; i < n; i++) {
    if (i === victim) continue;
    const kindsHere = [...new Set(objects.map((o) => o.kind))];
    for (const kind of kindsHere) for (const t of ['next', 'on', 'objInRoom', 'aloneOn'] as const) {
      const c: Clue = { t, who: i, kind }; if (T(c)) easy.push(c);
      else if (t === 'next' || t === 'on') { const nc: Clue = { t: 'not', c }; if (T(nc)) easy.push(nc); }
    }
    const w: Clue = { t: 'window', who: i }; if (T(w)) easy.push(w); else easy.push({ t: 'not', c: w });
    for (let r = 0; r < k; r++) { const c: Clue = { t: 'room', who: i, room: r }; if (T(c)) easy.push(c); else easy.push({ t: 'not', c }); }
    for (const t of ['alone'] as const) { const c: Clue = { t, who: i }; if (T(c)) easy.push(c); }
    for (const g of ['F', 'H'] as const) { const c: Clue = { t: 'noGender', who: i, g }; if (T(c)) easy.push(c); }
    for (const j of oth(i)) {
      for (const t of ['north', 'south', 'west', 'east'] as const) { const c: Clue = { t, who: i, of: j }; if (T(c)) easy.push(c); }
      const d: Clue = { t: 'diag', who: i, of: [j] }; if (T(d)) easy.push(d); else easy.push({ t: 'not', c: d });
      const d2 = oth(i).filter((x) => x !== j && rnd() < 0.5).slice(0, 1);
      if (d2.length) { const c: Clue = { t: 'diag', who: i, of: [j, d2[0]] }; if (T(c)) easy.push(c); }
      const a: Clue = { t: 'aloneWith', who: i, with: j }; if (T(a)) easy.push(a);
      const dr = solution[i][0] - solution[j][0], dc = solution[i][1] - solution[j][1];
      if (Math.abs(dr) <= 2 && Math.abs(dc) <= 2) hard.push({ t: 'offset', who: i, of: j, dr, dc });
      for (const x of oth(i)) if (x > j && T({ t: 'roomExact', who: i, others: [j, x] }) && rnd() < 0.7) easy.push({ t: 'roomExact', who: i, others: [j, x] });
    }
    hard.push({ t: 'row', who: i, k: solution[i][0] }, { t: 'col', who: i, k: solution[i][1] });
  }
  const pool = [...shuffle(easy), ...shuffle(hard)];
  const clues: Clue[] = [];
  const uniq = () => solve(p, { limit: 2 }, clues).length === 1;
  let pi = 0;
  while (pi < pool.length && clues.length < n) clues.push(pool[pi++]);
  while (pi < pool.length && !uniq()) clues.push(pool[pi++]);
  if (!uniq()) return null;
  for (const c of shuffle([...clues])) {
    const rest = clues.filter((x) => x !== c);
    if (solve(p, { limit: 2 }, rest).length === 1) clues.splice(0, clues.length, ...rest);
  }
  // une énigme où tout le monde a au moins un indice n'est pas nécessaire ; on trie par personne
  clues.sort((a, b) => (clueVars(a)?.[0] ?? 0) - (clueVars(b)?.[0] ?? 0));
  p.clues = clues;
  void windowCells;
  return p;
}

const plan: [number, number][] = [[4, 2], [5, 2], [6, 3], [7, 2], [8, 1]];
const out: Puzzle[] = []; let idx = 0;
for (const [n, cnt] of plan) for (let c = 0; c < cnt; c++) {
  for (let seed = 1 + c * 1000 + n + n * 10000; ; seed += 7) {
    const t0 = Date.now();
    const p = gen(n, seed, ++idx + 0);
    if (p) { out.push(p); process.stderr.write(`${n}x${n} ok seed=${seed} ${p.clues.length} indices ${Date.now() - t0}ms\n`); break; }
    idx--;
    if (seed > 200000) break;
  }
}
console.log(`// Fichier généré par gen.ts — ne pas modifier à la main.\nimport type { Puzzle } from './engine';\nexport const GENERATED: Puzzle[] = ${JSON.stringify(out, null, 1)};`);
