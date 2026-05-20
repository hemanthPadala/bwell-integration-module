import type { CodeableConcept, Coding, EntryBundle, HealthDataResponse, Identifier, Location, Meta, Narrative, Organization, Patient, Period, Practitioner, PractitionerRole, Reference, RelatedPerson } from "../common/index.js";
import { Condition } from "./index.js";
/**
 * Represents an Encounter resource.
 * @category Models
 * @title Encounter
 * @excerpt Represents an Encounter resource.
 */
export type Encounter = {
    /** Resource type */
    resourceType: string | null;
    /** Logical id of the resource */
    id: string;
    /** Identifiers for this encounter */
    identifier: (Identifier | null)[] | null;
    /** Metadata about the resource */
    meta: Meta | null;
    /** Text summary of the resource, for human interpretation */
    text: Narrative | null;
    /** Encounter type(s) */
    type: (CodeableConcept | null)[] | null;
    /** Status of the encounter */
    status: string | null;
    /** The period during which the encounter occurred */
    period: Period | null;
    /** Reason codes for the encounter */
    reasonCode: (CodeableConcept | null)[] | null;
    /** Class of the encounter */
    class: Coding | null;
    /** Hospitalization details */
    hospitalization: {
        dischargeDisposition: CodeableConcept | null;
    } | null;
    /** Locations associated with the encounter */
    location: (EncounterLocation | null)[] | null;
    /** Participants in the encounter */
    participant: (EncounterParticipant | null)[] | null;
    /** Service provider organization */
    serviceProvider: Reference<Organization> | null;
    /** Subject of the encounter (a patient) */
    subject: Reference<Patient> | null;
    /** Reason reference (linked condition) */
    reasonReference: (Reference<Condition> | null)[] | null;
};
type EncounterLocation = {
    /** Reference to the location resource */
    location: Reference<Location> | null;
    /** Status of the location during the encounter (e.g., active, completed) */
    status: string | null;
    /** Physical type of the location (e.g., room, ward) */
    physicalType: CodeableConcept | null;
    /** The period of time the patient was at this location */
    period: Period | null;
};
type EncounterParticipant = {
    /** Reference to the individual participating in the encounter (Practitioner, PractitionerRole, or RelatedPerson) */
    individual: Reference<PractitionerRole | RelatedPerson | Practitioner> | null;
    /** Role(s) of the participant in the encounter (e.g., primary, consulting) */
    type: (CodeableConcept | null)[] | null;
    /** The period of time the participant was involved in the encounter */
    period: Period | null;
};
/**
 * Bundle of encounter results.
 *
 * @category Models
 * @title EncounterBundle
 * @excerpt Bundle of encounter results.
 */
export type EncounterBundle = EntryBundle<Encounter>;
/**
 * Response for encounter search results with paging info.
 *
 * @category Models
 * @title EncounterResponse
 * @excerpt Response for encounter search results with paging info.
 */
export type EncounterResponse = HealthDataResponse<Encounter>;
export {};
