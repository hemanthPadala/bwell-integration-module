import { Address } from "./address.js";
import { CodeableConcept } from "./codeable-concept.js";
import { ContactPoint } from "./contact-point.js";
import { HumanName } from "./human-name.js";
import { Identifier } from "./identifier.js";
import { Patient } from "./patient.js";
import { Reference } from "./reference.js";
/**
 * Represents a personal or non-healthcare-specific relationship.
 *
 * @category Models
 * @title RelatedPerson
 * @excerpt Represents a personal or non-healthcare-specific relationship.
 */
export type RelatedPerson = {
    /** The type of resource, always "RelatedPerson". */
    resourceType: "RelatedPerson";
    /** Logical id of the related person resource. */
    id: string;
    /** Whether this related person record is in active use. */
    active: boolean | null;
    /** A list of names associated with the related person. */
    name: (HumanName | null)[] | null;
    /** A list of identifiers for the related person. */
    identifier: (Identifier | null)[] | null;
    /** A list of contact points (e.g., phone, email) for the related person. */
    telecom: (ContactPoint | null)[] | null;
    /** A list of addresses for the related person. */
    address: (Address | null)[] | null;
    /** The nature of the relationship between the patient and the related person. */
    relationship: (CodeableConcept | null)[] | null;
    /** Reference to the patient associated with this related person. */
    patient: Reference<Patient> | null;
};
