import { create } from 'zustand';

interface StudioState {
  masterVolume: number;
  setMasterVolume: (val: number) => void;
  activePanel: string | null;
  setActivePanel: (id: string | null) => void;
  isPowerOn: boolean;
  togglePower: () => void;
}

export const useStudioStore = create<StudioState>((set) => ({
  masterVolume: 80,
  setMasterVolume: (val) => set({ masterVolume: val }),
  activePanel: 'hero',
  setActivePanel: (id) => set({ activePanel: id }),
  isPowerOn: true,
  togglePower: () => set((state) => ({ isPowerOn: !state.isPowerOn })),
}));
