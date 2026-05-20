import type { Coding, GroupedHealthDataResponse, Period, ResourceBundle } from "../common/index.js";
/**
 * Response containing grouped care plan data with paging information.
 * Represents aggregated care plan information organized by groups.
 *
 * @category Models
 * @title CarePlanGroupBundle
 * @excerpt Response containing grouped care plan data with paging...
 */
export type CarePlanGroupBundle = ResourceBundle<CarePlanGroup>;
/**
 * Response for grouped care plan data with paging information.
 *
 * @category Models
 * @title CarePlanGroupResponse
 * @excerpt Response for grouped care plan data with paging information
 */
export type CarePlanGroupsResponse = GroupedHealthDataResponse<CarePlanGroup>;
/**
 * Grouped care plan data with summary information.
 * Contains aggregated information about care plans organized by category or intent.
 *
 * @category Models
 * @title CarePlanGroup
 * @excerpt Grouped care plan data with summary information
 */
export type CarePlanGroup = {
    /** Unique identifier for this group */
    id: string | null;
    /** Display name for this group */
    name: string | null;
    /** References to underlying resources */
    references: (string | null)[] | null;
    /** Source of the information */
    source: (string | null)[] | null;
    /** Display names for sources */
    sourceDisplay: (string | null)[] | null;
    /** Coded representation */
    coding: Coding | null;
    /** Care plan period */
    period: Period | null;
};
