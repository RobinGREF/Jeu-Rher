import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { clueText, evalClue, makeBoard, murderer, solve, type Clue, type Puzzle } from './engine';
import { TUTO } from './tuto';
import { PUZZLES } from './catalog';

test("énigme du tutoriel : solution unique, meurtrière Ana", () => {
  const s = solve(TUTO);
  assert.equal(s.length, 1);
  assert.deepEqual(s[0], TUTO.solution);
  assert.equal(TUTO.people[murderer(TUTO)].name, 'Ana');
});

const T: Puzzle = {
  ...TUTO, id: 't', n: 4, clues: [],
  rooms: [[0, 0, 1, 1], [0, 0, 1, 1], [2, 2, 3, 3], [2, 2, 3, 3]],
  roomNames: ['A', 'B', 'C', 'D'],
  objects: [{ kind: 'lit', cells: [[2, 0], [2, 1]] }, { kind: 'plante', cells: [[0, 1]] }, { kind: 'tapis', cells: [[3, 2], [3, 3]] }],
  windows: [{ side: 'W', from: 1, len: 2 }],
};
const B = makeBoard(T);
const ev = (c: Clue, ...pos: [number, number][]) => evalClue(B, T.people, c, pos);

test('indices : objets et pièces', () => {
  assert.ok(ev({ t: 'next', who: 0, kind: 'plante' }, [0, 0])); // à gauche de la plante
  assert.ok(ev({ t: 'next', who: 0, kind: 'plante' }, [1, 1])); // en dessous
  assert.ok(!ev({ t: 'next', who: 0, kind: 'plante' }, [0, 2])); // à droite mais mur : pièce différente
  assert.ok(!ev({ t: 'next', who: 0, kind: 'plante' }, [1, 0])); // diagonale
  assert.ok(ev({ t: 'on', who: 0, kind: 'lit' }, [2, 1]));
  assert.ok(!ev({ t: 'on', who: 0, kind: 'lit' }, [3, 1]));
  assert.ok(ev({ t: 'window', who: 0 }, [1, 0]) && ev({ t: 'window', who: 0 }, [2, 0]) && !ev({ t: 'window', who: 0 }, [0, 0]));
  assert.ok(ev({ t: 'room', who: 0, room: 3 }, [2, 3]));
  assert.ok(ev({ t: 'row', who: 0, k: 2 }, [2, 0]) && ev({ t: 'col', who: 0, k: 3 }, [0, 3]));
  assert.ok(ev({ t: 'objInRoom', who: 0, kind: 'tapis' }, [2, 2]));
  assert.ok(ev({ t: 'not', c: { t: 'on', who: 0, kind: 'lit' } }, [0, 0]));
});

test('indices : directions, décalage, diagonale', () => {
  assert.ok(ev({ t: 'north', who: 0, of: 1 }, [0, 3], [2, 0]));
  assert.ok(ev({ t: 'south', who: 0, of: 1 }, [3, 3], [2, 0]));
  assert.ok(ev({ t: 'west', who: 0, of: 1 }, [0, 0], [3, 1]));
  assert.ok(ev({ t: 'east', who: 0, of: 1 }, [0, 3], [3, 1]));
  assert.ok(ev({ t: 'offset', who: 0, of: 1, dr: -2, dc: -1 }, [0, 0], [2, 1]));
  assert.ok(!ev({ t: 'offset', who: 0, of: 1, dr: -2, dc: 1 }, [0, 0], [2, 1]));
  assert.ok(ev({ t: 'diag', who: 0, of: [1, 2] }, [0, 0], [3, 2], [2, 2])); // avec (2,2)
  assert.ok(!ev({ t: 'diag', who: 0, of: [1] }, [0, 0], [3, 2]));
});

test('indices : contenu des pièces', () => {
  // Ana (F) et Bruno (H) dans la pièce A ; Chloé (F) seule sur le tapis (pièce D) ; Victor (H) seul en pièce C
  const pos: [number, number][] = [[0, 0], [1, 1], [3, 3], [2, 0]];
  assert.ok(!ev({ t: 'alone', who: 0 }, ...pos));
  assert.ok(ev({ t: 'alone', who: 2 }, ...pos));
  assert.ok(ev({ t: 'aloneWith', who: 0, with: 1 }, ...pos));
  assert.ok(!ev({ t: 'aloneWith', who: 0, with: 2 }, ...pos));
  assert.ok(!ev({ t: 'noGender', who: 1, g: 'F' }, ...pos)); // Ana est une femme dans sa pièce
  assert.ok(ev({ t: 'noGender', who: 3, g: 'F' }, ...pos)); // Victor seul : aucune femme
  assert.ok(!ev({ t: 'noGender', who: 2, g: 'F' }, ...pos)); // Chloé elle-même
  assert.ok(ev({ t: 'roomExact', who: 0, others: [1] }, ...pos));
  assert.ok(ev({ t: 'aloneOn', who: 2, kind: 'tapis' }, ...pos));
  // un tapis occupé par quelqu'un d'autre (Bruno en (3,2), même tapis que (3,3))
  assert.ok(!ev({ t: 'aloneOn', who: 2, kind: 'tapis' }, [0, 0], [3, 2], [3, 3], [2, 0]));
});

test('tous les indices ont un texte', () => {
  for (const p of PUZZLES) for (const c of p.clues) assert.ok(clueText(p, c).length > 5);
});

test('catalogue : structure valide, solution unique et cohérente', () => {
  assert.ok(PUZZLES.length >= 10);
  const ids = new Set<string>();
  for (const p of PUZZLES) {
    assert.ok(!ids.has(p.id)); ids.add(p.id);
    const np = p.people.length;
    assert.equal(np, p.n, `${p.id}: N personnes dans une grille NxN`);
    assert.equal(p.rooms.length, p.n);
    assert.ok(p.rooms.every((row) => row.length === p.n && row.every((x) => x >= 0 && x < p.roomNames.length)));
    const b = makeBoard(p);
    const s = solve(p);
    assert.equal(s.length, 1, `${p.id}: solution unique`);
    assert.deepEqual(s[0], p.solution, `${p.id}: solution annoncée`);
    assert.equal(new Set(p.solution.map((c) => c[0])).size, p.n);
    assert.equal(new Set(p.solution.map((c) => c[1])).size, p.n);
    assert.ok(p.solution.every(([r, c]) => b.occ[r][c]));
    assert.ok(murderer(p) >= 0 && murderer(p) !== p.victim);
    assert.equal(new Set(p.people.map((x) => x.name[0])).size, np, `${p.id}: initiales distinctes`);
  }
});
