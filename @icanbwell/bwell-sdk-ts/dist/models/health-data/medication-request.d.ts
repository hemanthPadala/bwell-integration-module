import type { CodeableConcept, DispenseRequest, Dosage, EntryBundle, HealthDataResponse, Identifier, Medication, Meta, Narrative, Patient, Practitioner, Reference } from "../common/index.js";
import type { Encounter } from "./index.js";
/**
 * Represents a medication request resource.
 * An order or request for both supply of the medication and the instructions for
 * administration of the medication to a patient.
 *
 * @category Models
 * @title MedicationRequest
 * @excerpt Represents a medication request resource.
 */
export type MedicationRequest = {
    /** Resource type */
    resourceType: string | null;
    /**
     * The logical id of the resource.
     */
    id: string;
    /**
     * The metadata about the resource.
     */
    meta: Meta | null;
    /**
     * A code specifying the current state of the order.
     */
    status: string | null;
    /**
     * Indicates the type of medication request (for example, where the medication is expected to be consumed or administered).
     */
    category: (CodeableConcept | null)[] | null;
    /**
     * Identifiers associated with this medication request.
     */
    identifier: (Identifier | null)[] | null;
    /**
     * Whether the request is a proposal, plan, or an original order.
     */
    intent: string | null;
    /**
     * The base language in which the resource is written.
     */
    language: string | null;
    /**
     * Identifies the medication being requested.
     */
    medicationCodeableConcept: CodeableConcept | null;
    /**
     * Identifies the medication being requested.
     */
    medicationReference: Reference<Medication> | null;
    /**
     * A human-readable narrative that contains a summary of the resource.
     */
    text: Narrative | null;
    /**
     * A link to a resource representing the person or group to whom the medication will be given.
     */
    subject: Reference<Patient> | null;
    /**
     * The individual, organization, or device that initiated the request and has responsibility for its activation.
     */
    requester: Reference<Practitioner> | null;
    /**
     * The person who entered the order on behalf of another individual.
     */
    recorder: Reference<Practitioner> | null;
    /**
     * The encounter or episode of care that provides additional context for this request.
     */
    encounter: Reference<Encounter> | null;
    /**
     * The date (and perhaps time) when the prescription was initially written or authored on.
     */
    authoredOn: string | null;
    /**
     * Indicates how the medication is to be used by the patient.
     */
    dosageInstruction: (Dosage | null)[] | null;
    /**
     * Indicates the specific details for the dispense or medication supply part of a medication request.
     */
    dispenseRequest: DispenseRequest | null;
    /**
     * The reason or the indication for ordering or not ordering the medication.
     */
    reasonCode: (CodeableConcept | null)[] | null;
    /**
     * The description of the overall pattern of the administration of the medication to the patient.
     */
    courseOfTherapyType: CodeableConcept | null;
};
/**
 * Bundle of medication request results.
 *
 * @category Models
 * @title MedicationRequestBundle
 * @excerpt Bundle of medication request results.
 */
export type MedicationRequestBundle = EntryBundle<MedicationRequest>;
/**
 * Response for medication request search results with paging info.
 *
 * @category Models
 * @title MedicationRequestResponse
 * @excerpt Response for medication request search results with paging info.
 */
export type MedicationRequestResponse = HealthDataResponse<MedicationRequest>;
