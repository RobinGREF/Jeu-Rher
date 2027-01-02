import type { Puzzle } from './engine';
import { GENERATED } from './generated';
import { TUTO } from './tuto';

export const PUZZLES: Puzzle[] = [TUTO, ...GENERATED];
