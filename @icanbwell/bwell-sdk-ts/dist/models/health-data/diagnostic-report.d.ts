import type { Attachment, CodeableConcept, EntryBundle, HealthDataResponse, Identifier, Meta, Reference } from "../common/index.js";
/**
 * Represents a diagnostic report resource.
 * The findings and interpretation of diagnostic tests performed on patients, groups of patients,
 * devices, and locations, and/or specimens derived from these.
 *
 * @category Models
 * @title DiagnosticReport
 * @excerpt Represents a diagnostic report resource.
 */
export type DiagnosticReport = {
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
     * Identifiers assigned to this report by the performer or other systems.
     */
    identifier: (Identifier | null)[] | null;
    /**
     * Details concerning a service requested.
     */
    basedOn: (Reference | null)[] | null;
    /**
     * The status of the diagnostic report.
     */
    status: string | null;
    /**
     * A code that classifies the clinical discipline, department or diagnostic service that created the report.
     */
    category: (CodeableConcept | null)[] | null;
    /**
     * A code or name that describes this diagnostic report.
     */
    code: CodeableConcept | null;
    /**
     * The time or time-period the observed values are related to.
     */
    effectiveDateTime: string | null;
    /**
     * The healthcare event which this DiagnosticReport is about.
     */
    encounter: Reference | null;
    /**
     * The date and time that this version of the report was made available to providers.
     */
    issued: string | null;
    /**
     * The diagnostic service that is responsible for issuing the report.
     */
    performer: (Reference | null)[] | null;
    /**
     * Rich text representation of the entire result as issued by the diagnostic service.
     */
    presentedForm: (Attachment | null)[] | null;
    /**
     * Observations that are part of this diagnostic report.
     */
    result: (Reference | null)[] | null;
    /**
     * The healthcare professionals responsible for interpreting the results.
     */
    resultsInterpreter: (Reference | null)[] | null;
    /**
     * The subject of the report, typically a patient.
     */
    subject: Reference | null;
};
/**
 * Bundle of diagnostic report results.
 *
 * @category Models
 * @title DiagnosticReportBundle
 * @excerpt Bundle of diagnostic report results.
 */
export type DiagnosticReportBundle = EntryBundle<DiagnosticReport>;
/**
 * Response for diagnostic report search results with paging info.
 *
 * @category Models
 * @title DiagnosticReportResponse
 * @excerpt Response for diagnostic report search results with paging info.
 */
export type DiagnosticReportResponse = HealthDataResponse<DiagnosticReport>;
