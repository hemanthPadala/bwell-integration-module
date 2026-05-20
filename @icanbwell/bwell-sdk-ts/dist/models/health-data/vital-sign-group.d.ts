import type { CodeableConcept, Coding, Component, Extension, GroupedHealthDataResponse, ReferenceRange, ResourceBundle } from "../common/index.js";
/**
 * Bundle containing vital sign group data with paging information.
 * Maps exactly to GraphQL GetVitalSignGroupsQueryResults structure.
 *
 * @category Models
 * @title VitalSignGroupBundle
 * @excerpt Bundle containing vital sign group data with paging...
 */
export type VitalSignGroupBundle = ResourceBundle<VitalSignGroup>;
/**
 * Response for grouped vital sign data with paging information.
 *
 * @category Models
 * @title VitalSignGroupsResponse
 * @excerpt Response for grouped vital sign data with paging information
 */
export type VitalSignGroupsResponse = GroupedHealthDataResponse<VitalSignGroup>;
/**
 * Represents a vital sign group resource matching GraphQL structure.
 *
 * @category Models
 * @title VitalSignGroup
 * @excerpt Represents a vital sign group resource matching GraphQL...
 */
export interface VitalSignGroup {
    /** Resource identifier */
    id: string;
    /** Group name */
    name: string;
    /** Source information */
    source: string[];
    /** Source display names */
    sourceDisplay: string[];
    /** Effective date time */
    effectiveDateTime: string;
    /** References to underlying resources */
    references: string[];
    /** Category information */
    category: CodeableConcept[];
    /** Coding information */
    coding: Coding;
    /** Interpretation information */
    interpretation: CodeableConcept[];
    /** Value information */
    value: Extension;
    /** Reference range */
    referenceRange: ReferenceRange[];
    /** Component information */
    component: Component[];
}
