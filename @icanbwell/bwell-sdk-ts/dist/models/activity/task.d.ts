import type { CodeableConcept, EntryBundle, Extension, HealthDataResponse, Identifier, Meta, Period, Reference } from "../common/index.js";
/**
 * Represents a task resource.
 *
 * @category Models
 * @title Task
 * @excerpt Represents a task resource
 */
export type Task = {
    /** A set of rules under which this content was created */
    resourceType: string | null;
    /** Logical id of this artifact */
    id: string;
    /** Business identifiers for this task */
    identifier: (Identifier | null)[] | null;
    /** Metadata about the resource */
    meta: Meta | null;
    /** Human-readable description of task */
    description: string | null;
    /** The status of the task */
    status: string | null;
    /** Task Type */
    code: CodeableConcept | null;
    /** Formal definition of task */
    instantiatesCanonical: string | null;
    /** Start and end time of execution */
    executionPeriod: Period | null;
    /** In progress | completed | suspended | rejected | failed | cancelled */
    businessStatus: CodeableConcept | null;
    /** Task last modified date */
    lastModified: string | null;
    /** Beneficiary of the Task */
    for: Reference | null;
    /** What task is acting on */
    focus: Reference | null;
    /** Request fulfilled by this task */
    basedOn: (Reference | null)[] | null;
    /** Indicates how quickly the Task should be addressed with respect to other requests */
    priority: string | null;
    /** Information used to perform task */
    output: (TaskOutput | null)[] | null;
    /** Additional content defined by implementations */
    extension: (Extension | null)[] | null;
};
/**
 * Represents output information from a task.
 *
 * @category Models
 * @type TaskOutput
 * @excerpt Task Output
 */
type TaskOutput = {
    /** Kind of output */
    type: CodeableConcept | null;
    /** Result as simple string */
    valueString: string | null;
    /** Result as coded concept */
    valueCodeableConcept: CodeableConcept | null;
};
/**
 * Bundle of task search results.
 * Contains multiple task entries from search operations.
 *
 * @category Models
 * @title TaskBundle
 * @excerpt Bundle of task search results
 */
export type TaskBundle = EntryBundle<Task>;
/**
 * Response for task search results with paging info.
 *
 * @category Models
 * @title TaskResponse
 * @excerpt Response for task search results with paging info.
 */
export type TaskResponse = HealthDataResponse<Task>;
export {};
