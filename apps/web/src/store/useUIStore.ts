import { create } from 'zustand';

interface UIState {
  isSidebarOpen: boolean;
  activeModal: string | null;
  setIsSidebarOpen: (isOpen: boolean) => void;
  setActiveModal: (modal: string | null) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: true,
  activeModal: null,
  setIsSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
  setActiveModal: (modal) => set({ activeModal: modal }),
  closeModal: () => set({ activeModal: null }),
}));
