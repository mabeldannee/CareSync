import { create } from 'zustand';

export const useDoctorStore = create((set) => ({
  doctors: [],
  filter: 'All',
  isLoading: false,
  error: null,

  setDoctors: (doctors) => set({ doctors }),
  setFilter: (filter) => set({ filter }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
