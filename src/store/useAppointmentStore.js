import { create } from 'zustand';

export const useAppointmentStore = create((set, get) => ({
  appointments: [],
  isLoading: false,
  error: null,

  setAppointments: (appointments) => set({ appointments }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  addAppointment: (appt) =>
    set((state) => ({ appointments: [appt, ...state.appointments] })),

  getUpcoming: () =>
    get().appointments.filter((a) => a.Status === 'Upcoming'),
}));
