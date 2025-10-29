import { create } from 'zustand';
import type { GeneratedSpecial, GenerationInput } from '@/types/special';

interface SpecialsState {
  lastInput?: GenerationInput & { sessionId?: string };
  specials: GeneratedSpecial[];
  setInput: (input: GenerationInput & { sessionId?: string }) => void;
  setSpecials: (specials: GeneratedSpecial[]) => void;
  reset: () => void;
}

export const useSpecialsStore = create<SpecialsState>((set) => ({
  specials: [],
  setInput: (input) => set({ lastInput: input }),
  setSpecials: (specials) => set({ specials }),
  reset: () => set({ specials: [], lastInput: undefined }),
}));
