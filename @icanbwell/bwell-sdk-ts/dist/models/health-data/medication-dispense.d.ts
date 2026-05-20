import type { CodeableConcept, Dosage, EntryBundle, HealthDataResponse, Identifier, Location, Medication, Meta, Patient, Practitioner, PractitionerRole, Quantity, Reference } from "../common/index.js";
import { Encounter } from "./index.js";
/**
 * Represents a MedicationDispense performer actor.
 */
export type MedicationDispensePerformerActor = Practitioner | PractitionerRole;
/**
 * Represents a medication dispense resource.
 *
 * @category Models
 * @title MedicationDispense
 * @excerpt Represents a medication dispense resource.
 */
export type MedicationDispense = {
    /** Resource type */
    resourceType: string | null;
    /**
     * The logical id of the resource.
     */
    id: string;
    /** Identifiers for this medication dispense */
    identifier: (Identifier | null)[] | null;
    /**
     * The metadata about the resource.
     */
    meta: Meta | null;
    /**
     * A code specifying the state of the dispense event.
     */
    status: string | null;
    /**
     * Indicates the type of medication dispense (for example, where the medication is expected to be consumed or administered)
     */
    category: CodeableConcept | null;
    /**
     * Identifies the medication being administered.
     */
    medicationCodeableConcept: CodeableConcept | null;
    /**
     * Identifies the medication being administered.
     */
    medicationReference: Reference<Medication> | null;
    /**
     * A link to a resource representing the person or the group to whom the medication will be given.
     */
    subject: Reference<Patient> | null;
    /**
     * The encounter or episode of care that establishes the context for this event.
     */
    context: Reference<Encounter> | null;
    /**
     * Indicates who or what performed the event. (TODO)
     */
    performer: {
        /**
         * The device, practitioner, etc. that performed the action.
         */
        actor: Reference<MedicationDispensePerformerActor> | null;
    }[] | null;
    /**
     * The number of days supply of medication.
     */
    daysSupply: Quantity | null;
    /**
     * The amount of medication that has been dispensed. Includes unit of measure.
     */
    quantity: Quantity | null;
    /**
     * The time when the dispensed product was packaged and reviewed.
     */
    whenPrepared: string | null;
    /**
     * The time the dispensed product was provided to the patient or their representative.
     */
    whenHandedOver: string | null;
    /**
     * Indicates how the medication is to be used by the patient.
     */
    dosageInstruction: (Dosage | null)[] | null;
    /**
     * Indicates the type of dispensing event that is performed. For example, Trial Fill, Completion of Trial, Partial Fill, Emergency Fill, Samples, etc.
     */
    type: CodeableConcept | null;
    /**
     * The principal physical location where the dispense was performed.
     */
    location: Reference<Location> | null;
    /**
     * Indicates the medication order that is being dispensed against.
     */
    authorizingPrescription: (Reference | null)[] | null;
};
/**
 * Bundle of medication dispense results.
 *
 * @category Models
 * @title MedicationDispenseBundle
 * @excerpt Bundle of medication dispense results.
 */
export type MedicationDispenseBundle = EntryBundle<MedicationDispense>;
/**
 * Response for medication dispense search results with paging info.
 *
 * @category Models
 * @title MedicationDispenseResponse
 * @excerpt Response for medication dispense search results with paging info.
 */
export type MedicationDispenseResponse = HealthDataResponse<MedicationDispense>;
