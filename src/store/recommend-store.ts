import { create } from 'zustand';

export type RecommendInput = {
  use: 'dev' | 'gaming' | 'editing' | 'office';
  budget: number;
  preference: 'silent' | 'balanced' | 'performance';
  limit: number;
};

type RecommendStore = {
  input: RecommendInput;
  setInput: (next: Partial<RecommendInput>) => void;
};

export const useRecommendStore = create<RecommendStore>((set) => ({
  input: {
    use: 'dev',
    budget: 150,
    preference: 'balanced',
    limit: 5,
  },
  setInput: (next) =>
    set((state) => ({
      input: {
        ...state.input,
        ...next,
      },
    })),
}));
