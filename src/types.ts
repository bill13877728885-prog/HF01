/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  phonetic?: string;
  unit: number;
  category: string;
  // A custom render function or SVG definition string to show high-quality illustrations
  illustrationType: 'svg' | 'icon' | 'number' | 'custom';
  illustrationKey: string; // references local illustration rendering functions
  color: string; // primary theme color for this item
}

export interface GameLevel {
  id: string;
  unitId: number;
  unitTitle: string;
  levelTitle: string;
  description: string;
  items: VocabularyItem[];
}

export interface MatchPair {
  id: string;
  leftId: string; // vocabulary item id
  rightId: string; // vocabulary item id or string key
  color: string;
  isCorrect: boolean;
}

export interface ConnectionPoint {
  id: string;
  x: number;
  y: number;
  side: 'left' | 'right';
}

export interface StudentStats {
  completedLevels: string[]; // list of level ids
  stars: Record<string, number>; // levelId -> stars (1, 2, or 3)
  totalScore: number;
  unlockedCharacters: string[];
  currentAvatar: string;
}

export interface DialogueBubble {
  speaker: 'zoom' | 'zip' | 'chenjie' | 'mike';
  text: string;
  mood: 'happy' | 'excited' | 'thinking' | 'cheering' | 'idle';
}
