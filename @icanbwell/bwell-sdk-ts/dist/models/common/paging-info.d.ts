/**
 * Paging information for paginated GraphQL responses.
 * Contains metadata about the current page and total results.
 *
 * @category Models
 * @title PagingInfo
 * @excerpt Metadata for paginated GraphQL responses
 */
export type PagingInfo = {
    /** Current page number (1-based) */
    page_number: number;
    /** Number of items per page */
    page_size: number;
    /** Total number of pages */
    total_pages: number;
    /** Total number of items across all pages */
    total_items: number;
};
