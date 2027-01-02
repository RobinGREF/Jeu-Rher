import type { Puzzle } from './engine';

/** Énigme du tutoriel (4x4) : Ana 0, Bruno 1, Chloé 2, Victor 3 (victime). */
export const TUTO: Puzzle = {
  id: 'tuto', titre: 'Tutoriel : la maison de Victor', niveau: 0, n: 4,
  rooms: [[0, 0, 0, 0], [0, 0, 0, 0], [1, 1, 1, 1], [1, 1, 1, 1]],
  roomNames: ['Cuisine', 'Chambre'],
  objects: [
    { kind: 'table', cells: [[0, 2]] }, { kind: 'tv', cells: [[1, 1]] },
    { kind: 'fauteuil', cells: [[2, 0]] }, { kind: 'plante', cells: [[3, 3]] },
  ],
  windows: [{ side: 'N', from: 0, len: 1 }],
  people: [{ name: 'Ana', g: 'F' }, { name: 'Bruno', g: 'H' }, { name: 'Chloé', g: 'F' }, { name: 'Victor', g: 'H' }],
  victim: 3,
  clues: [
    { t: 'next', who: 0, kind: 'table' },
    { t: 'on', who: 1, kind: 'fauteuil' },
    { t: 'next', who: 2, kind: 'plante' },
  ],
  solution: [[0, 1], [2, 0], [3, 2], [1, 3]],
};
