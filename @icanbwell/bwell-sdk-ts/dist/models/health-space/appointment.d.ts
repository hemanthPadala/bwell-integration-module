import { CodeableConcept, Extension, Meta, Reference } from "../common/index.js";
import type { AppointmentParticipant } from "./appointment-participant.js";
/**
 * Healthcare appointment resource.
 * Represents a scheduled meeting between patients and healthcare providers.
 *
 * @category Models
 * @title Appointment
 * @excerpt Healthcare appointment resource
 */
export type Appointment = {
    /** Unique appointment identifier */
    id: string;
    /** Current appointment status */
    status: string | null;
    /** Metadata about the appointment resource */
    meta: Meta | null;
    /** Appointment start time */
    start: string | null;
    /** Appointment end time */
    end: string | null;
    /** Reason for cancellation (if applicable) */
    cancelationReason: CodeableConcept | null;
    /** Additional appointment extensions */
    extension: (Extension | null)[] | null;
    /** Type of service being performed */
    serviceType: (CodeableConcept | null)[] | null;
    /** Supporting information references */
    supportingInformation: (Reference | null)[] | null;
    /** Appointment participants */
    participant: (AppointmentParticipant | null)[] | null;
};
