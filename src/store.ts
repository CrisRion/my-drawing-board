import { create } from "zustand";

interface AppState {
  color: string;
  lineWidth: number;
  setColor: (color: string) => void;
  setLineWidth: (lineWidth: number) => void;
}

export const useStore = create<AppState>((set) => ({
  color: "#000000",
  lineWidth: 5,
  setColor: (color) => set({ color }),
  setLineWidth: (lineWidth) => set({ lineWidth }),
}));
