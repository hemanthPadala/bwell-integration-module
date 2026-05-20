import type { Coding, GroupedHealthDataResponse, ResourceBundle } from "../common/index.js";
/**
 * Response containing grouped condition data with paging information.
 * Represents aggregated condition information organized by groups.
 *
 * @category Models
 * @title ConditionGroupBundle
 * @excerpt Response containing grouped condition data with paging information
 */
export type ConditionGroupBundle = ResourceBundle<ConditionGroup>;
/**
 * Response for grouped condition data with paging information.
 *
 * @category Models
 * @title ConditionGroupsResponse
 * @excerpt Response for grouped condition data with paging information
 */
export type ConditionGroupsResponse = GroupedHealthDataResponse<ConditionGroup>;
/**
 * Grouped condition data with summary information.
 * Contains aggregated information about conditions organized by category or type.
 *
 * @category Models
 * @title ConditionGroup
 * @excerpt Grouped condition data with summary information
 */
export type ConditionGroup = {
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
    /** Coded representation of the condition */
    coding: Coding | null;
};
