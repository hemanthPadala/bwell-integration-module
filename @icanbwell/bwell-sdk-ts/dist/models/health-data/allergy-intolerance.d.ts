import type { Annotation, CodeableConcept, HealthDataResponse, Meta, Narrative, Period, Reference } from "../common/index.js";
import { AllergyIntoleranceReaction } from "./allergy-intolerance-reaction.js";
/**
 * Represents an allergy or intolerance to a substance.
 * Based on the FHIR AllergyIntolerance resource with GraphQL-compatible structure.
 *
 * @category Models
 * @title AllergyIntolerance
 * @excerpt Represents an allergy or intolerance to a substance
 */
export type AllergyIntolerance = {
    /** Logical id of this artifact */
    id: string;
    /** A set of rules under which this content was created */
    resourceType: string | null;
    /** Metadata about the resource */
    meta: Meta | null;
    /** Text summary of the resource, for human interpretation */
    text: Narrative | null;
    /** Code for the allergy or intolerance */
    code: CodeableConcept | null;
    /** Category of the allergy/intolerance */
    category: (string | null)[] | null;
    /** Estimate of the potential clinical harm, or seriousness */
    criticality: string | null;
    /** Date(/time) when allergy or intolerance was identified */
    onsetDateTime: string | null;
    /** Date(/time) of last known occurrence of a reaction */
    lastOccurrence: string | null;
    /** Date first version of the resource instance was recorded */
    recordedDate: string | null;
    /** Who recorded the sensitivity */
    recorder: Reference | null;
    /** Period when allergy was active */
    onsetPeriod: Period | null;
    /** Adverse Reaction Events linked to exposure to substance */
    reaction: (AllergyIntoleranceReaction | null)[] | null;
    /** Additional text not captured in other fields */
    note: (Annotation | null)[] | null;
    /** Assertion about certainty associated with the propensity */
    verificationStatus: CodeableConcept | null;
    /** Active, inactive, resolved */
    clinicalStatus: CodeableConcept | null;
    /** Allergy | Intolerance - Underlying mechanism (if known) */
    type: string | null;
};
/**
 * Response for allergy intolerance search results with paging info.
 *
 * @category Models
 * @title AllergyIntoleranceResponse
 * @excerpt Response for allergy intolerance search results with paging info.
 */
export type AllergyIntoleranceResponse = HealthDataResponse<AllergyIntolerance>;
