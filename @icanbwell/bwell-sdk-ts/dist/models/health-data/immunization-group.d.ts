import type { Coding, GroupedHealthDataResponse, ResourceBundle } from "../common/index.js";
/**
 * Bundle containing immunization group data with paging information.
 * Maps exactly to GraphQL GetImmunizationGroupsQueryResults structure.
 *
 * @category Models
 * @title ImmunizationGroupBundle
 * @excerpt Bundle containing immunization group data with paging information
 */
export type ImmunizationGroupBundle = ResourceBundle<ImmunizationGroup>;
/**
 * Response for grouped immunization data with paging information.
 *
 * @category Models
 * @title ImmunizationGroupsResponse
 * @excerpt Response for grouped immunization data with paging information
 */
export type ImmunizationGroupsResponse = GroupedHealthDataResponse<ImmunizationGroup>;
/**
 * Represents an immunization group resource matching GraphQL structure.
 *
 * @category Models
 * @title ImmunizationGroup
 * @excerpt Represents an immunization group resource matching GraphQL structure
 */
export interface ImmunizationGroup {
    /** Resource identifier */
    id: string;
    /** Group name */
    name: string;
    /** References to underlying resources */
    references: string[];
    /** Occurrence date time */
    occurrenceDateTime: string;
    /** Source information */
    source: string[];
    /** Source display names */
    sourceDisplay: string[];
    /** Coding information */
    coding: Coding;
}
