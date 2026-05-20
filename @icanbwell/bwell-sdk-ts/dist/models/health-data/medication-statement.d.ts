import type { CodeableConcept, Dosage, EntryBundle, HealthDataResponse, Meta, Period, Reference } from "../common/index.js";
/**
 * Represents a medication statement resource.
 * A record of a medication that is being consumed by a patient.
 * A MedicationStatement may indicate that the patient may be taking the medication now
 * or has taken the medication in the past or will be taking the medication in the future.
 *
 * @category Models
 * @title MedicationStatement
 * @excerpt Represents a medication statement resource indicating a patient's medication usage.
 */
export type MedicationStatement = {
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
     * A code representing the patient or other source's judgment about the state of
     * the medication used that this statement is about. Generally, this will be
     * active or completed.
     */
    status: string | null;
    /**
     * Identifies the medication being consumed.
     */
    medicationCodeableConcept: CodeableConcept | null;
    /**
     * A reason for why the medication is being/was taken.
     */
    reasonCode: (CodeableConcept | null)[] | null;
    /**
     * The interval of time during which it is being asserted that the patient
     * is/was/will be taking the medication (or was not taking, when the
     * MedicationStatement.taken element is No).
     */
    effectivePeriod: Period | null;
    /**
     * Indicates how the medication is/was or should be taken by the patient.
     */
    dosage: (Dosage | null)[] | null;
    /**
     * Allows linking the MedicationStatement to the underlying MedicationRequest,
     * or to other information that supports or is used to derive the MedicationStatement.
     */
    derivedFrom: (Reference | null)[] | null;
};
/**
 * Bundle of medication statement results.
 *
 * @category Models
 * @title MedicationStatementBundle
 * @excerpt Bundle of medication statement results.
 */
export type MedicationStatementBundle = EntryBundle<MedicationStatement>;
/**
 * Response for medication statement search results with paging info.
 *
 * @category Models
 * @title MedicationStatementResponse
 * @excerpt Response for medication statement search results with paging info.
 */
export type MedicationStatementResponse = HealthDataResponse<MedicationStatement>;
