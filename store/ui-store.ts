import { create } from "zustand";

type UIState = {
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  selectedDivision: string | null;
  setSelectedDivision: (slug: string | null) => void;
};

export const useUIStore = create<UIState>((set) => ({
  mobileNavOpen: false,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  selectedDivision: null,
  setSelectedDivision: (slug) => set({ selectedDivision: slug }),
}));
