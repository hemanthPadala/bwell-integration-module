import { EntryBundle, HealthDataResponse } from "../common/bundle.js";
import { Annotation, CodeableConcept, Identifier, Location, Meta, Narrative, Organization, Patient, Period, Practitioner, Reference } from "../common/index.js";
import { Encounter } from "../index.js";
/**
 * Represents a clinical procedure performed on a patient.
 *
 * @category Models
 * @title Procedure
 * @excerpt Represents a clinical procedure performed on a patient.
 */
export type Procedure = {
    /** The type of resource. */
    resourceType: "Procedure";
    /** Logical id of the procedure resource. */
    id: string;
    /** Identifiers for the procedure. */
    identifier: (Identifier | null)[] | null;
    /** Metadata about the resource. */
    meta: Meta | null;
    /** Text summary of the resource, for human interpretation. */
    text: Narrative | null;
    /** Additional notes or comments about the procedure. */
    note: (Annotation | null)[] | null;
    /** The status of the procedure (e.g., completed, in-progress). */
    status: string | null;
    /** Classification of the procedure (e.g., surgical, diagnostic). */
    category: CodeableConcept | null;
    /** Specific procedure code (e.g., CPT, SNOMED). */
    code: CodeableConcept | null;
    /** Location where the procedure was performed. */
    location: Reference<Location> | null;
    /** Date and time when the procedure was performed. */
    performedDateTime: string | null;
    /** Period during which the procedure was performed. */
    performedPeriod: Period | null;
    /** Free-text description of when the procedure was performed. */
    performedString: string | null;
    /** List of people and organizations who performed the procedure. */
    performer: (ProcedurePerformer | null)[] | null;
    /** Reason codes for why the procedure was performed. */
    reasonCode: (CodeableConcept | null)[] | null;
    /** Anatomical site(s) on the patient where the procedure was performed. */
    bodySite: (CodeableConcept | null)[] | null;
    /** The result or outcome of the procedure. */
    outcome: CodeableConcept | null;
    /** Instructions or follow-up actions after the procedure. */
    followUp: (CodeableConcept | null)[] | null;
    /** Complications that occurred during or after the procedure. */
    complication: (CodeableConcept | null)[] | null;
    /** The patient on whom the procedure was performed. */
    subject: Reference<Patient> | null;
    /** The person who recorded the procedure. */
    recorder: Reference<Patient | Practitioner> | null;
    /** The person who asserted the procedure as having been performed. */
    asserter: Reference<Patient | Practitioner> | null;
    /** The encounter during which this procedure was performed or created.  */
    encounter: Reference<Encounter> | null;
};
/**
 * Indicates who performed the procedure.
 *
 * @category Models
 * @title ProcedurePerformer
 * @excerpt Indicates organization/practitioner who performed the procedure.
 */
export type ProcedurePerformer = {
    actor: Reference<Practitioner | Organization> | null;
};
/**
 * Bundle of procedure search results.
 *
 * @category Models
 * @title ProcedureBundle
 * @excerpt Bundle of procedure search results
 */
export type ProcedureBundle = EntryBundle<Procedure>;
/**
 * Response for procedure search results with paging info.
 *
 * @category Models
 * @title ProcedureResponse
 * @excerpt Response for procedure search results with paging info.
 */
export type ProcedureResponse = HealthDataResponse<Procedure>;
