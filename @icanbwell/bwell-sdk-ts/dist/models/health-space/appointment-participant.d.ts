import { CodeableConcept, Location, Practitioner, Reference } from "../common/index.js";
/**
 * Participant in an appointment.
 * Represents individuals or entities involved in the scheduled appointment.
 *
 * @category Models
 * @title AppointmentParticipant
 * @excerpt Participant in an appointment
 */
export type AppointmentParticipant = {
    /** Unique participant identifier */
    id: string | null;
    /** Type of participant (patient, provider, etc.) */
    type: (CodeableConcept | null)[] | null;
    /** Reference to the actual participant */
    actor: Reference<AppointmentParticipantActor> | null;
};
/**
 * Represents the actor participating in an appointment, which can be a practitioner or a location.
 *
 * @category Models
 * @type AppointmentParticipantActor
 * @excerpt Appointment Participant Actor
 */
export type AppointmentParticipantActor = Practitioner | AppointmentParticipantLocation;
/**
 * Represents a location participating in an appointment.
 *
 * @category Models
 * @type AppointmentParticipantLocation
 * @excerpt Appointment Participant Location
 */
export type AppointmentParticipantLocation = Omit<Location, "name"> & {
    /** The name of the location, or null if not available. */
    locationName: string | null;
};
