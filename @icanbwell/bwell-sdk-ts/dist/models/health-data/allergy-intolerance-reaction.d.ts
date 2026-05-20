import { Annotation, CodeableConcept } from "../common/index.js";
/**
 * Represents a reaction to an allergy or intolerance.
 * Used within AllergyIntolerance resources to describe adverse reactions.
 *
 * @category Models
 * @title AllergyIntoleranceReaction
 * @excerpt Represents a reaction to an allergy or intolerance
 */
export type AllergyIntoleranceReaction = {
    /** Unique id for the element within a resource */
    id: string | null;
    /** Date(/time) when manifestations showed */
    onset: string | null;
    /** Clinical assessment of the severity */
    severity: string | null;
    /** Description of the event as a whole */
    description: string | null;
    /** Clinical symptoms/signs associated with the event */
    manifestation: (CodeableConcept | null)[] | null;
    /** Text about event not captured in other fields */
    note: (Annotation | null)[] | null;
};
