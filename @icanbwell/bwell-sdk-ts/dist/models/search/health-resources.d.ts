import { Coding } from "../common/coding.js";
import { Endpoint } from "../common/endpoint.js";
import { Identifier } from "../common/identifier.js";
import { SearchResponseOrganization } from "../common/index.js";
import { Location } from "../common/location.js";
import { FilterField } from "../enums/filter-field.js";
import { Gender } from "../enums/gender.js";
import { SearchResultType } from "../enums/search-result-type.js";
/**
 * Bookable information indicating availability through different channels.
 * Used to indicate whether a resource can be booked online or via phone.
 *
 * @category Models
 * @title Bookable
 * @excerpt Booking availability through different channels
 */
export type Bookable = {
    /** Whether online booking is available */
    online: boolean | null;
    /** Whether phone booking is available */
    phone: boolean | null;
};
/**
 * Scheduling information for a location.
 * Contains bookable information and identifiers for the location.
 *
 * @category Models
 * @title Scheduling
 * @excerpt Scheduling and booking information for a location
 */
export type Scheduling = {
    /** Scheduling identifier */
    identifier: (Identifier | null)[] | null;
    /** Bookable information */
    bookable: Bookable | null;
};
/**
 * Health resource location with distance information.
 * Extends the base Location type with additional distance data for search results.
 *
 * @category Models
 * @title HealthResourceLocation
 * @excerpt Location with distance information for health resource searches
 */
export type HealthResourceLocation = Location & {
    /** Distance in miles from the search location */
    distanceInMiles: number | null;
    /** Scheduling information */
    scheduling: Scheduling | null;
};
/**
 * Represents a health resource search result.
 * Contains information about healthcare providers, facilities, or services.
 *
 * @category Models
 * @title HealthResource
 * @excerpt Health resource search result with provider and location details
 */
export type HealthResource = {
    /** Type of search result (practitioner, practice, etc.) */
    type: SearchResultType | null;
    /** Unique identifier for the resource */
    id: string | null;
    /** Text content or description */
    content: string | null;
    /** National Provider Identifier(s) */
    npi: (string | null)[] | null;
    /** Gender of the provider (for practitioners) */
    gender: Gender | null;
    /** Medical specialties */
    specialty: Coding[] | null;
    /** Bookable information */
    bookable: Bookable | null;
    /** Associated locations */
    location: (HealthResourceLocation | null)[] | null;
    /** Associated organizations */
    organization: (SearchResponseOrganization | null)[] | null;
    /** Direct endpoints */
    endpoint: Endpoint[] | null;
};
/**
 * Represents a filter value with count information.
 * Used for faceted search and filtering capabilities.
 *
 * @category Models
 * @title FilterValue
 * @excerpt Filter value with occurrence count
 */
export type FilterValue = {
    /** The filter value */
    value: string | null;
    /** Number of occurrences of this value */
    count: number | null;
};
/**
 * Represents metadata for a filter value.
 * Contains the field that can be filtered on and available values.
 *
 * @category Models
 * @title FilterValueMeta
 * @excerpt Metadata for filter values with field and available values
 */
export type FilterValueMeta = {
    /** The field that can be filtered on */
    field: FilterField | null;
    /** Available values for this filter field */
    values: (FilterValue | null)[] | null;
};
/**
 * Bundle containing paginated health resource search results.
 * Includes pagination metadata, filter values for faceted search, and the actual results.
 *
 * @category Models
 * @title HealthResourcesBundle
 * @excerpt Paginated bundle of health resource search results with filters
 */
export type HealthResourcesBundle = {
    /** Pagination information */
    pagingInfo: {
        /** Current page number (1-based) */
        pageNumber: number;
        /** Number of items per page */
        pageSize: number;
        /** Total number of items across all pages */
        totalItems: number;
        /** Total number of pages available */
        totalPages: number;
    } | null;
    /** Available filter values for faceted search */
    filterValues: (FilterValueMeta | null)[] | null;
    /** The search results */
    results: HealthResource[] | null;
};
