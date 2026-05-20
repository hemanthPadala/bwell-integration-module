import { Endpoint } from "./endpoint.js";
import { Address, CodeableConcept, ContactPoint, Identifier, Meta, Reference } from "./index.js";
/**
 * Represents a healthcare organization.
 *
 * @category Models
 * @title Organization
 * @excerpt Healthcare organization with name and endpoints
 */
export type Organization = {
    /** Resource type */
    resourceType: string | null;
    /** Organization identifiers */
    identifier: (Identifier | null)[] | null;
    /** Organization name */
    name: string | null;
    /** Organization endpoints */
    endpoint: (Reference<Endpoint> | null)[] | null;
    /** Organization alias (equivalent to connection slug) */
    alias: (string | null) | null;
    /** Organization address */
    address: (Address | null)[] | null;
    /** Contact information */
    telecom: (ContactPoint | null)[] | null;
    /** Active status of the organization */
    active: boolean | null;
    /** The unique identifier for the organization resource */
    id: string;
    /** The type of the organization */
    type: (CodeableConcept | null)[] | null;
    /** Metadata about the resource */
    meta: Meta | null;
};
/**
 * Represents a healthcare organization.
 *
 * @category Models
 * @title SearchResponseOrganization
 * @excerpt Healthcare organization with name and endpoints
 */
export type SearchResponseOrganization = {
    /** Organization name */
    name: string | null;
    /** Organization endpoints */
    endpoint: (Endpoint | null)[] | null;
};
