import { Address } from "./address.js";
import { CodeableConcept } from "./codeable-concept.js";
import { ContactPoint } from "./contact-point.js";
import { Identifier } from "./identifier.js";
import { Reference } from "./reference.js";
/**
 * Geographic position coordinates.
 * Used for location-based services and mapping.
 *
 * @category Models
 * @title LocationPosition
 * @excerpt Geographic position coordinates
 */
export type LocationPosition = {
    /** Latitude coordinate */
    latitude: number | null;
    /** Longitude coordinate */
    longitude: number | null;
};
/**
 * Represents a physical location or place.
 * Contains details about a location including contact information, address, and managing organization.
 *
 * @category Models
 * @title Location
 * @excerpt Represents a physical location or place
 */
export type Location = {
    /** Unique resource identifier */
    id: string;
    /** Display name */
    name: string | null;
    /** Alternate names */
    alias: (string | null)[] | null;
    /** Resource description */
    description: string | null;
    /** Business identifiers */
    identifier: (Identifier | null)[] | null;
    /** Contact information */
    telecom: (ContactPoint | null)[] | null;
    /** Address information */
    address: Address | null;
    /** Geographic position */
    position: LocationPosition | null;
    /** Managing organization reference */
    managingOrganization: Reference;
    /** Indicates the type of function performed at the location. */
    type: (CodeableConcept | null)[] | null;
    /** Operational status of the location. */
    status: string | null;
};
