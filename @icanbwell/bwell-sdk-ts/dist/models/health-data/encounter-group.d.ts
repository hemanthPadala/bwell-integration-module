import type { Coding, GroupedHealthDataResponse, ResourceBundle } from "../common/index.js";
/**
 * Bundle containing encounter group data with paging information.
 * Maps exactly to GraphQL GetEncountersGroupQueryResults structure.
 *
 * @category Models
 * @title EncounterGroupBundle
 * @excerpt Bundle containing encounter group data with paging information
 */
export type EncounterGroupBundle = ResourceBundle<EncounterGroup>;
/**
 * Response for grouped encounter data with paging information.
 *
 * @category Models
 * @title EncounterGroupsResponse
 * @excerpt Response for grouped encounter data with paging information
 */
export type EncounterGroupsResponse = GroupedHealthDataResponse<EncounterGroup>;
/**
 * Represents an encounter group with aggregated data.
 * Maps exactly to GraphQL encounter group resource structure.
 *
 * @category Models
 * @title EncounterGroup
 * @excerpt Represents an encounter group with aggregated data
 */
export interface EncounterGroup {
    /** Group identifier */
    id: string;
    /** Name of the group */
    name: string;
    /** Array of references in this group */
    references: string[];
    /** Participant information */
    participant: string;
    /** Date information */
    date: string;
    /** Source information */
    source: string[];
    /** Source display names */
    sourceDisplay: string[];
    /** Class information */
    class: Coding;
    /** Type information */
    type: Coding;
    /** Coding information */
    coding: Coding;
}
