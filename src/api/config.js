// ============================================================
// CareSync API Configuration
// ============================================================
// Update these constants when wiring up real Zoho Catalyst
// Function endpoints. No other files need to change.
// ============================================================

export const GET_APPOINTMENTS_URL  = 'https://your-catalyst-project.catalyst.zoho.com/baas/v1/function/getAppointments';
export const BOOK_APPOINTMENT_URL  = 'https://your-catalyst-project.catalyst.zoho.com/baas/v1/function/bookAppointment';
export const GET_MEDICINES_URL     = 'https://your-catalyst-project.catalyst.zoho.com/baas/v1/function/getMedicines';
export const ADD_MEDICINE_URL      = 'https://your-catalyst-project.catalyst.zoho.com/baas/v1/function/addMedicine';
export const DELETE_MEDICINE_URL   = 'https://your-catalyst-project.catalyst.zoho.com/baas/v1/function/deleteMedicine';
export const GET_DOCTORS_URL       = 'https://your-catalyst-project.catalyst.zoho.com/baas/v1/function/getDoctors';

// Set to true to use stub/placeholder data instead of real API calls
export const USE_STUBS = true;
