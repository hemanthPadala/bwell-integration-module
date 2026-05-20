import type { Coding, GroupedHealthDataResponse, ResourceBundle } from "../common/index.js";
/**
 * Bundle containing diagnostic report lab group data with paging information.
 * Maps exactly to GraphQL GetDiagnosticReportLabGroupsQueryResults structure.
 *
 * @category Models
 * @title DiagnosticReportLabGroupBundle
 * @excerpt Bundle containing diagnostic report lab group data with...
 */
export type DiagnosticReportLabGroupBundle = ResourceBundle<DiagnosticReportLabGroup>;
/**
 * Response for grouped diagnostic report lab data with paging information.
 *
 * @category Models
 * @title DiagnosticReportLabGroupsResponse
 * @excerpt Response for grouped diagnostic report lab data with paging information
 */
export type DiagnosticReportLabGroupsResponse = GroupedHealthDataResponse<DiagnosticReportLabGroup>;
/**
 * Represents a diagnostic report lab group resource matching GraphQL structure.
 *
 * @category Models
 * @title DiagnosticReportLabGroup
 * @excerpt Represents a diagnostic report lab group resource matching...
 */
export interface DiagnosticReportLabGroup {
    /** Resource identifier */
    id: string;
    /** Effective date time */
    effectiveDateTime: string;
    /** Issued date */
    issued: string;
    /** Group name */
    name: string;
    /** Performer information */
    performer: string;
    /** References to underlying resources */
    references: string[];
    /** Source information */
    source: string[];
    /** Source display names */
    sourceDisplay: string[];
    /** Coding information */
    coding: Coding;
}
