export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type DefenderType = 'tracker' | 'patroller' | 'sprinter';

export interface Defender {
  id: number;
  x: number;
  y: number;
  speed: number;
  type: DefenderType;
  crossed?: boolean;
  direction?: 1 | -1;
  sprintCounter?: number;
}

// FIX: Add missing GdScriptConcept interface.
export interface GdScriptConcept {
  key: string;
  title: string;
  description: string;
  prompt: string;
}
