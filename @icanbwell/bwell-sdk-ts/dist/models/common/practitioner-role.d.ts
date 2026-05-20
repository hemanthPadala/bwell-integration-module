import { CodeableConcept } from "./codeable-concept.js";
import { ContactPoint } from "./contact-point.js";
import { Endpoint } from "./endpoint.js";
import { Identifier } from "./identifier.js";
import { Location } from "./location.js";
import { Organization } from "./organization.js";
import { Period } from "./period.js";
import { Practitioner } from "./practitioner.js";
import { Reference } from "./reference.js";
/**
 * The types of services that may be provided by a practitioner for a organization.
 *
 * @category Models
 * @title PractitionerRole
 * @excerpt The types of services that may be provided by a practitioner for a organization.
 */
export type PractitionerRole = {
    /** The type of resource, always "PractitionerRole". */
    resourceType: "PractitionerRole";
    /** Logical id of the practitioner role resource. */
    id: string;
    /** Business identifiers for the practitioner role. */
    identifier: (Identifier | null)[] | null;
    /** Reference to the practitioner who is performing the role. */
    practitioner: Reference<Practitioner> | null;
    /** Reference to the organization where the practitioner is performing the role. */
    organization: Reference<Organization> | null;
    /** Roles which this practitioner is authorized to perform (e.g., doctor, nurse). */
    code: (CodeableConcept | null)[] | null;
    /** Specific specialties practiced by the practitioner in this role. */
    specialty: (CodeableConcept | null)[] | null;
    /** Locations where the practitioner provides care. */
    location: (Reference<Location> | null)[] | null;
    /** Contact details for the practitioner relevant to this role. */
    telecom: (ContactPoint | null)[] | null;
    /** Whether this practitioner role record is in active use. */
    active: boolean | null;
    /** Endpoints associated with the practitioner for this role. */
    endpoint: (Reference<Endpoint> | null)[] | null;
    /** The period during which the practitioner is authorized to perform the role. */
    period: Period | null;
};
