import type { Extension } from "./extension.js";
import type { Identifier } from "./identifier.js";
/**
 * Represents a reference to another resource.
 * Used for linking between FHIR resources.
 *
 * @typeParam T - The type of the referenced resource when resolved
 * @category Models
 * @title Reference
 * @excerpt Represents a reference to another resource
 */
export type Reference<T = null> = {
    /** Reference identifier */
    id: string | null;
    /** Literal reference, Relative, internal or absolute URL */
    reference: string | null;
    /** Type the reference refers to */
    type: string | null;
    /** Text alternative for the resource */
    display: string | null;
    /** Additional content extensions */
    extension: (Extension | null)[] | null;
    /** Identifiers for the reference */
    identifier: Identifier | null;
    /** The referenced resource (when resolved) */
    resource: T | null;
};
