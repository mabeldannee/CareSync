import { GET_DOCTORS_URL, USE_STUBS } from './config';

// Stub data matching Catalyst Data Store shape: { Name, Specialization }
const STUB_DOCTORS = [
  { id: '1', Name: 'Dr. Priya Sharma',    Specialization: 'Cardiologist' },
  { id: '2', Name: 'Dr. Arjun Mehta',     Specialization: 'Neurologist' },
  { id: '3', Name: 'Dr. Kavita Rao',      Specialization: 'Dermatologist' },
  { id: '4', Name: 'Dr. Rahul Nair',      Specialization: 'Orthopedist' },
  { id: '5', Name: 'Dr. Sunita Patel',    Specialization: 'Pediatrician' },
  { id: '6', Name: 'Dr. Vikram Joshi',    Specialization: 'Psychiatrist' },
  { id: '7', Name: 'Dr. Ananya Krishnan', Specialization: 'Oncologist' },
  { id: '8', Name: 'Dr. Deepak Verma',    Specialization: 'General Physician' },
];

/**
 * Fetch all available doctors.
 * @returns {Promise<Array<{ id, Name, Specialization }>>}
 */
export async function getDoctors() {
  if (USE_STUBS) {
    await new Promise(r => setTimeout(r, 900));
    return STUB_DOCTORS;
  }
  const res = await fetch(GET_DOCTORS_URL);
  if (!res.ok) throw new Error('Failed to fetch doctors');
  return res.json();
}
