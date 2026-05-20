import type { Coding, GroupedHealthDataResponse, ResourceBundle } from "../common/index.js";
/**
 * Grouped allergy intolerance data with summary information.
 * Contains aggregated information about allergies organized by category or substance.
 *
 * @category Models
 * @title AllergyIntoleranceGroup
 * @excerpt Grouped allergy intolerance data with summary information
 */
export type AllergyIntoleranceGroup = {
    /** Unique identifier for this group */
    id: string | null;
    /** Display name for this group */
    name: string | null;
    /** References to underlying resources */
    references: (string | null)[] | null;
    /** Date when the record was created */
    recordedDate: string | null;
    /** Source of the information */
    source: (string | null)[] | null;
    /** Display names for sources */
    sourceDisplay: (string | null)[] | null;
    /** Coded representation of the allergy */
    coding: Coding | null;
    /** Criticality level for the group */
    criticality: Coding | null;
};
/**
 * Response containing grouped allergy intolerance data with paging information.
 * Represents aggregated allergy intolerance information organized by groups.
 *
 * @category Models
 * @title AllergyIntoleranceGroupBundle
 * @excerpt Response containing grouped allergy intolerance data with paging...
 */
export type AllergyIntoleranceGroupBundle = ResourceBundle<AllergyIntoleranceGroup>;
/**
 * Response for grouped allergy intolerance data with paging information.
 *
 * @category Models
 * @title AllergyIntoleranceGroupsResponse
 * @excerpt Response for grouped allergy intolerance data with paging information
 */
export type AllergyIntoleranceGroupsResponse = GroupedHealthDataResponse<AllergyIntoleranceGroup>;
