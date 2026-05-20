/**
 * Appointment update result.
 * Returned when an appointment is successfully updated (e.g., cancelled).
 *
 * @category Models
 * @title AppointmentUpdate
 * @excerpt Appointment update result
 */
export type AppointmentUpdate = {
    /** Unique appointment identifier */
    id: string;
    /** Current appointment status */
    status: string | null;
};
