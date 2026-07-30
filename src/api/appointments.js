import { GET_APPOINTMENTS_URL, BOOK_APPOINTMENT_URL, USE_STUBS } from './config';

// Stub data matching Catalyst Data Store shape
const STUB_APPOINTMENTS = [
  {
    id: '1',
    PatientName: 'Mabel',
    DoctorName: 'Dr. Priya Sharma',
    Date: '2026-08-02',
    Time: '10:00 AM',
    Status: 'Upcoming',
    Specialization: 'Cardiologist',
  },
  {
    id: '2',
    PatientName: 'Mabel',
    DoctorName: 'Dr. Rahul Nair',
    Date: '2026-08-05',
    Time: '2:30 PM',
    Status: 'Upcoming',
    Specialization: 'Orthopedist',
  },
  {
    id: '3',
    PatientName: 'Mabel',
    DoctorName: 'Dr. Kavita Rao',
    Date: '2026-07-18',
    Time: '11:00 AM',
    Status: 'Completed',
    Specialization: 'Dermatologist',
  },
];

/**
 * Get all appointments for the patient.
 * @returns {Promise<Array<{ id, PatientName, DoctorName, Date, Time, Status, Specialization }>>}
 */
export async function getAppointments() {
  if (USE_STUBS) {
    await new Promise(r => setTimeout(r, 1100));
    return STUB_APPOINTMENTS;
  }
  const res = await fetch(GET_APPOINTMENTS_URL);
  if (!res.ok) throw new Error('Failed to fetch appointments');
  return res.json();
}

/**
 * Book a new appointment.
 * @param {{ PatientName, DoctorName, Date, Time, Status }} data
 * @returns {Promise<{ id, PatientName, DoctorName, Date, Time, Status }>}
 */
export async function bookAppointment(data) {
  if (USE_STUBS) {
    await new Promise(r => setTimeout(r, 800));
    return { id: Date.now().toString(), ...data, Status: 'Upcoming' };
  }
  const res = await fetch(BOOK_APPOINTMENT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to book appointment');
  return res.json();
}
