import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { nextHint, type PlayState } from './hints';
import { PUZZLES } from './catalog';
import type { Cell } from './engine';

// Un joueur qui applique toujours l'aide doit finir chaque énigme, sans qu'aucune déduction ne soit fausse.
for (const p of PUZZLES.filter((q) => q.n <= 7)) {
  test(`aide : ${p.id} (${p.n}x${p.n}) se termine par des déductions valides`, () => {
    const st: PlayState = { placed: p.people.map(() => null), crosses: Array.from({ length: p.n }, () => Array<boolean>(p.n).fill(false)) };
    const isSol = (r: number, c: number) => p.solution.some((q) => q[0] === r && q[1] === c);
    let steps = 0;
    for (; steps < 200; steps++) {
      const h = nextHint(p, st);
      assert.notEqual(h.kind, 'error');
      assert.notEqual(h.kind, 'stuck', `${p.id}: bloqué à l'étape ${steps}`);
      if (h.kind === 'murder') break;
      if (h.place) { assert.deepEqual(h.place.cell, p.solution[h.place.person]); st.placed[h.place.person] = h.place.cell as Cell; }
      else if (h.cross) { for (const [r, c] of h.cross) { assert.ok(!isSol(r, c), `${p.id}: croix fausse ${r},${c} (${h.kind})`); st.crosses[r][c] = true; } }
      else assert.fail(`${p.id}: indice sans action (${h.kind})`);
      assert.ok(h.where && h.deduction && h.action);
    }
    assert.ok(st.placed.every(Boolean), `${p.id}: toutes les personnes placées`);
  });
}

test("l'aide signale d'abord une erreur", () => {
  const p = PUZZLES[0];
  const st: PlayState = { placed: p.people.map(() => null), crosses: Array.from({ length: p.n }, () => Array<boolean>(p.n).fill(false)) };
  st.placed[0] = [3, 0]; // Ana mal placée
  assert.equal(nextHint(p, st).kind, 'error');
  st.placed[0] = null; st.crosses[0][1] = true; // croix sur la vraie case d'Ana
  assert.equal(nextHint(p, st).kind, 'error');
});
