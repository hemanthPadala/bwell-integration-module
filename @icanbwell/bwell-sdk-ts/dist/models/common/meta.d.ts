import type { Coding } from "./coding.js";
/**
 * Represents a Meta object containing version and audit information.
 * Used in FHIR resources to track versioning, source, and security tags.
 *
 * @category Models
 * @title Meta
 * @excerpt Represents a Meta object containing version and audit...
 */
export type Meta = {
    /** Version identifier for this resource */
    versionId: string | null;
    /** When this resource was last updated */
    lastUpdated: string | null;
    /** The source system for this resource */
    source: string | null;
    /** Security tags applied to this resource */
    security: (Coding | null)[] | null;
    /** General tags applied to this resource */
    tag: (Coding | null)[] | null;
};
