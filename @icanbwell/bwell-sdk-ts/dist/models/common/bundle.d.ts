import type { PagingInfo } from "./paging-info.js";
/**
 * Generic bundle type for resources with paging information.
 * Used for paginated results from GraphQL queries.
 *
 * @typeParam T The type of resource contained in the bundle
 * @category Models
 * @title ResourceBundle
 * @excerpt Generic bundle type for resources with paging information
 */
export type ResourceBundle<T> = {
    /** Resource array */
    resources: T[];
    /** Paging information */
    paging_info: PagingInfo | null;
};
/**
 * Generic simple bundle type for entry-based bundles.
 * Used for search result bundles that contain entries.
 *
 * @typeParam T The type of entry contained in the bundle
 * @category Models
 * @title EntryBundle
 * @excerpt Generic simple bundle type for entry-based bundles
 */
export type EntryBundle<T> = {
    /** Unique identifier */
    id: string | null;
    /** Entry array */
    entry: (IdentifiedResourceEntry<T> | null)[] | null;
    /** Total result count available on server (for paging) */
    total: number | null;
};
/**
 * Generic entry wrapper type for bundle entries with identifiers.
 * Used to wrap resources within bundle entries that need tracking IDs.
 *
 * @typeParam T The type of resource being wrapped
 * @category Models
 * @title IdentifiedResourceEntry
 * @excerpt Generic entry wrapper type for bundle entries with...
 */
export type IdentifiedResourceEntry<T> = {
    /** Entry identifier */
    id: string | null;
    /** The wrapped resource */
    resource: T | null;
};
/**
 * The SDK result type for health data queries that include paging information
 * at the top level.
 *
 * @category Models
 * @title HealthDataResponse
 * @excerpt The SDK result type for health data queries that include paging information at the top level
 */
export type HealthDataResponse<T> = EntryBundle<T> & {
    pagingInfo: SDKPagingInfo | null;
};
/**
 * The SDK result type for grouped health data queries that include paging information
 * at the top level.
 *
 * @category Models
 * @title GroupedHealthDataResponse
 * @excerpt The SDK result type for grouped health data queries that include paging information at the top level
 */
export type GroupedHealthDataResponse<T> = Omit<ResourceBundle<T>, "paging_info"> & {
    pagingInfo: SDKPagingInfo | null;
};
/**
 * Common interface used to return paging information.
 *
 * @category Models
 * @title PaginatedBundle
 * @excerpt Common interface used to return paging information
 */
export type SDKPagingInfo = {
    pageNumber: number | null;
    pageSize: number | null;
    totalItems: number | null;
    totalPages: number | null;
};
