import type { Annotation, CodeableConcept, EntryBundle, Extension, HealthDataResponse, Identifier, Meta, Narrative, Patient, Period, Practitioner, Reference } from "../common/index.js";
import { Encounter } from "./index.js";
/**
 * Represents a condition resource.
 *
 * @category Models
 * @title Condition
 * @excerpt Represents a condition resource.
 */
export type Condition = {
    /** Resource type */
    resourceType: string | null;
    /**
     * The logical id of the resource, as used in the URL for the resource. Once assigned, this value never changes.
     */
    id: string;
    /** Identifiers for this condition */
    identifier: (Identifier | null)[] | null;
    /**
     * The metadata about the resource. This is content that is maintained by the infrastructure. Changes to the content might not always be associated with version changes to the resource.
     */
    meta: Meta | null;
    /** Text summary of the resource, for human interpretation. */
    text: Narrative | null;
    /** Additional condition extensions. */
    extension: (Extension | null)[] | null;
    /**
     * Identification of the condition, problem or diagnosis.
     */
    code: CodeableConcept | null;
    /**
     * The clinical status of the condition.
     */
    clinicalStatus: CodeableConcept | null;
    /**
     * None
     */
    onsetDateTime: string | null;
    /**
     * The recordedDate represents when this particular Condition record was created in the system, which is often a system-generated date.
     */
    recordedDate: string | null;
    /**
     * Individual who recorded the record and takes responsibility for its content.
     */
    recorder: Reference<Patient | Practitioner> | null;
    /**
     * Additional information about the Condition. This is a general notes/comments entry  for description of the Condition, its diagnosis and prognosis.
     */
    note: (Annotation | null)[] | null;
    /**
     * None
     */
    onsetPeriod: Period | null;
    /**
     * None
     */
    abatementDateTime: string | null;
    /**
     * None
     */
    abatementPeriod: Period | null;
    /**
     * The patient the condition record is associated with.
     */
    subject: Reference<Patient> | null;
    /**
     * A category assigned to the condition.
     */
    category: CodeableConcept[] | null;
    /**
     * A subjective assessment of the severity of the condition as evaluated by the clinician.
     */
    severity: CodeableConcept | null;
    /**
     * The verification status to support the clinical status of the condition.
     */
    verificationStatus: CodeableConcept | null;
    /**
     * The anatomical location where this condition manifests itself.
     */
    bodySite: CodeableConcept[] | null;
    /** Individual who is making the condition statement. */
    asserter: Reference<Patient> | null;
    /** The encounter during which this condition was made.  */
    encounter: Reference<Encounter> | null;
};
/**
 * Bundle of condition search results.
 * Contains multiple conditions from search operations.
 *
 * @category Models
 * @title ConditionBundle
 * @excerpt Bundle of condition search results
 */
export type ConditionBundle = EntryBundle<Condition>;
/**
 * Response for condition search results with paging info.
 *
 * @category Models
 * @title ConditionResponse
 * @excerpt Response for condition search results with paging info.
 */
export type ConditionResponse = HealthDataResponse<Condition>;
