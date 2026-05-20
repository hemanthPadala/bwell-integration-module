import { HealthDataResponse } from "../common/index.js";
import type { Annotation, CodeableConcept, EntryBundle, Identifier, Meta, Narrative, Period, Reference } from "../common/index.js";
import { Timing } from "../common/timing.js";
import { Condition } from "./condition.js";
/**
 * Represents a care plan resource.
 *
 * @category Models
 * @title CarePlan
 * @excerpt Represents a care plan resource.
 */
export type CarePlan = {
    /** A set of rules under which this content was created */
    resourceType: string | null;
    /** Logical id of this artifact */
    id: string;
    /** Identifiers for this care plan */
    identifier: (Identifier | null)[] | null;
    /** Metadata about the resource */
    meta: Meta | null;
    /** Text summary of the resource, for human interpretation */
    text: Narrative | null;
    /** Human-readable description of the care plan */
    description: string | null;
    /** Human-friendly name for the care plan.*/
    title: string | null;
    /**
     * Identifies what "kind" of plan this is to support differentiation between
     * multiple co-existing plans; e.g. "Home health", "psychiatric", "asthma",
     * "disease management", "wellness plan", etc.
     */
    category: (CodeableConcept | null)[] | null;
    /** Indicates when the plan did (or is intended to) come into effect and end. */
    period: Period | null;
    /**
     * Represents when this particular CarePlan record was created in the system,
     * which is often a system-generated date.
     */
    created: string | null;
    /** General notes about the care plan not covered elsewhere. */
    note: (Annotation | null)[] | null;
    /**
     * Indicates whether the plan is currently being acted upon,
     * represents future intentions or is now a historical record.
     */
    status: string | null;
    /**
     * Indicates the level of authority/intentionality associated
     * with the care plan and where the care plan fits into the workflow chain.
     */
    intent: string | null;
    /**
     * Identifies a planned action to occur as part of the plan. For example,
     * a medication to be used, lab tests to perform, self-monitoring,
     * education, etc.
     */
    activity: (CarePlanActivity | null)[] | null;
    /**
     * Identifies the conditions/problems/concerns/diagnoses/etc. whose
     * management and/or mitigation are handled by this plan.
     */
    addresses: (Reference<Condition> | null)[] | null;
    /**
     * Identifies the patient or group whose intended care is described by the plan.
     */
    subject: Reference | null;
};
/**
 * Represents a planned activity within a care plan.
 *
 * @category Models
 * @title CarePlanActivity
 * @excerpt Represents a planned activity within a care plan
 */
export type CarePlanActivity = {
    /**
     * A simple summary of a planned activity suitable for a general care plan
     * system (e.g. form driven) that doesn't know about specific resources such
     * as procedure etc.
     */
    detail: CarePlanDetail | null;
};
/**
 * A simple summary of a planned activity suitable for a general care plan
 * system (e.g. form driven) that doesn't know about specific resources such
 * as procedure etc.
 *
 * @category Models
 * @title CarePlanDetail
 * @excerpt A simple summary of a planned activity suitable for a general care plan system.
 */
export type CarePlanDetail = {
    /**
     * A description of the kind of resource the in-line definition of a care plan
     * activity is representing. The CarePlan.activity.detail is an in-line definition
     * when a resource is not referenced using CarePlan.activity.reference. For example,
     * a MedicationRequest, a ServiceRequest, or a CommunicationRequest.
     */
    kind: string | null;
    /**
     * Detailed description of the type of planned activity; e.g. what lab test,
     * what procedure, what kind of encounter.
     */
    code: CodeableConcept | null;
    /** Identifies what progress is being made for the specific activity. */
    status: string | null;
    /**
     * Indicates when the activity is scheduled to occur.
     */
    scheduledPeriod: Period | null;
    /**
     * Indicates when the activity is scheduled to occur (as a string).
     */
    scheduledString: string | null;
    /** Indicates when the activity is scheduled to occur (as a timing). */
    scheduledTiming: Timing | null;
};
/**
 * Bundle of care plan search results.
 * Contains multiple care plan entries from search operations.
 *
 * @category Models
 * @title CarePlanBundle
 * @excerpt Bundle of care plan search results
 */
export type CarePlanBundle = EntryBundle<CarePlan>;
/**
 * Response for care plan search results with paging info.
 *
 * @category Models
 * @title CarePlanResponse
 * @excerpt Response for care plan search results with paging info.
 */
export type CarePlanResponse = HealthDataResponse<CarePlan>;
