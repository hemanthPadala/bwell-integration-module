import type { CodeableConcept, Coding, Component, Extension, GroupedHealthDataResponse, ReferenceRange, ResourceBundle } from "../common/index.js";
/**
 * Bundle containing lab group data with paging information.
 * Maps exactly to GraphQL GetLabGroupsQueryResults structure.
 *
 * @category Models
 * @title LabGroupBundle
 * @excerpt Bundle containing lab group data with paging information
 */
export type LabGroupBundle = ResourceBundle<LabGroup>;
/**
 * Response for grouped lab data with paging information.
 *
 * @category Models
 * @title LabGroupsResponse
 * @excerpt Response for grouped lab data with paging information
 */
export type LabGroupsResponse = GroupedHealthDataResponse<LabGroup>;
/**
 * Represents a lab group resource matching GraphQL structure.
 *
 * @category Models
 * @title LabGroup
 * @excerpt Represents a lab group resource matching GraphQL structure
 */
export interface LabGroup {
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
    /** Reference range */
    referenceRange: ReferenceRange[];
    /** Value information */
    value: Extension;
    /** Interpretation information */
    interpretation: CodeableConcept[];
    /** Component information */
    component: Component[];
}
