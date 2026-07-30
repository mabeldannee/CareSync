import { create } from 'zustand';

export const useMedicineStore = create((set, get) => ({
  medicines: [],
  takenToday: new Set(),   // Set of medicine ids marked taken today
  isLoading: false,
  error: null,

  setMedicines: (medicines) => set({ medicines }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  addMedicine: (med) =>
    set((state) => ({ medicines: [...state.medicines, med] })),

  removeMedicine: (id) =>
    set((state) => ({
      medicines: state.medicines.filter((m) => m.id !== id),
      takenToday: (() => {
        const next = new Set(state.takenToday);
        next.delete(id);
        return next;
      })(),
    })),

  toggleTaken: (id) =>
    set((state) => {
      const next = new Set(state.takenToday);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { takenToday: next };
    }),

  isTaken: (id) => get().takenToday.has(id),
}));
