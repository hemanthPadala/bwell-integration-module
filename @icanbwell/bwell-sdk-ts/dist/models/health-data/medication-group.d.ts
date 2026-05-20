import type { Coding, GroupedHealthDataResponse, ResourceBundle } from "../common/index.js";
/**
 * Bundle containing medication group data with paging information.
 * Maps exactly to GraphQL GetMedicationGroupsQueryResults structure.
 *
 * @category Models
 * @title MedicationGroupBundle
 * @excerpt Bundle containing medication group data with paging information
 */
export type MedicationGroupBundle = ResourceBundle<MedicationGroup>;
/**
 * Response for grouped medication data with paging information.
 *
 * @category Models
 * @title MedicationGroupsResponse
 * @excerpt Response for grouped medication data with paging information
 */
export type MedicationGroupsResponse = GroupedHealthDataResponse<MedicationGroup>;
/**
 * Represents a medication group resource matching GraphQL structure.
 *
 * @category Models
 * @title MedicationGroup
 * @excerpt Represents a medication group resource matching GraphQL structure
 */
export interface MedicationGroup {
    /** Resource identifier */
    id: string;
    /** Group name */
    name: string;
    /** Source information */
    source: string[];
    /** Source display names */
    sourceDisplay: string[];
    /** References to underlying resources */
    references: string[];
    /** Authored on date */
    authoredOn: string;
    /** Coding information */
    coding: Coding;
    /** Status information */
    status: Coding;
}
