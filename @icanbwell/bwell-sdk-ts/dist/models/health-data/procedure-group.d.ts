import type { Coding, GroupedHealthDataResponse, ResourceBundle } from "../common/index.js";
/**
 * Bundle containing procedure group data with paging information.
 * Maps exactly to GraphQL GetProcedureGroupsQueryResults structure.
 *
 * @category Models
 * @title ProcedureGroupBundle
 * @excerpt Bundle containing procedure group data with paging information
 */
export type ProcedureGroupBundle = ResourceBundle<ProcedureGroup>;
/**
 * Response for grouped procedure data with paging information.
 *
 * @category Models
 * @title ProcedureGroupsResponse
 * @excerpt Response for grouped procedure data with paging information
 */
export type ProcedureGroupsResponse = GroupedHealthDataResponse<ProcedureGroup>;
/**
 * Represents a procedure group resource matching GraphQL structure.
 *
 * @category Models
 * @title ProcedureGroup
 * @excerpt Represents a procedure group resource matching GraphQL structure
 */
export interface ProcedureGroup {
    /** Resource identifier */
    id: string;
    /** Group name */
    name: string;
    /** References to underlying resources */
    references: string[];
    /** Performer information */
    performer: string[];
    /** Performed date */
    performedDate: string;
    /** Source information */
    source: string[];
    /** Source display names */
    sourceDisplay: string[];
    /** Coding information */
    coding: Coding;
}
