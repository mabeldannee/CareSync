import { GET_MEDICINES_URL, ADD_MEDICINE_URL, DELETE_MEDICINE_URL, USE_STUBS } from './config';

// Stub data matching Catalyst Data Store shape: { PatientName, MedicineName, Dosage, Time }
const STUB_MEDICINES = [
  { id: '1', PatientName: 'Mabel', MedicineName: 'Metformin',    Dosage: '500mg',  Time: '08:00' },
  { id: '2', PatientName: 'Mabel', MedicineName: 'Vitamin D3',   Dosage: '1000IU', Time: '08:00' },
  { id: '3', PatientName: 'Mabel', MedicineName: 'Lisinopril',   Dosage: '10mg',   Time: '13:00' },
  { id: '4', PatientName: 'Mabel', MedicineName: 'Omega-3',      Dosage: '1g',     Time: '20:00' },
  { id: '5', PatientName: 'Mabel', MedicineName: 'Melatonin',    Dosage: '5mg',    Time: '22:00' },
];

/**
 * Get all medicines for the patient.
 * @returns {Promise<Array<{ id, PatientName, MedicineName, Dosage, Time }>>}
 */
export async function getMedicines() {
  if (USE_STUBS) {
    await new Promise(r => setTimeout(r, 800));
    return STUB_MEDICINES;
  }
  const res = await fetch(GET_MEDICINES_URL);
  if (!res.ok) throw new Error('Failed to fetch medicines');
  return res.json();
}

/**
 * Add a new medicine reminder.
 * @param {{ PatientName, MedicineName, Dosage, Time }} data
 * @returns {Promise<{ id, PatientName, MedicineName, Dosage, Time }>}
 */
export async function addMedicine(data) {
  if (USE_STUBS) {
    await new Promise(r => setTimeout(r, 500));
    return { id: Date.now().toString(), ...data };
  }
  const res = await fetch(ADD_MEDICINE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to add medicine');
  return res.json();
}

/**
 * Delete a medicine reminder by id.
 * @param {string} id
 * @returns {Promise<void>}
 */
export async function deleteMedicine(id) {
  if (USE_STUBS) {
    await new Promise(r => setTimeout(r, 400));
    return;
  }
  const res = await fetch(`${DELETE_MEDICINE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete medicine');
}
