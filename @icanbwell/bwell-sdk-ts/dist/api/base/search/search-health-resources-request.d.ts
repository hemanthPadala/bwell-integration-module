import { SearchFiltersInput, SearchLocation, UserInput } from "../../../graphql/schema.js";
import { DataSet, SearchContext, SortField } from "../../../models/enums/index.js";
import { PagedRequest, PagedRequestInput, PagedRequestValidator } from "../../../requests/index.js";
import { FieldSortOrder } from "../index.js";
/**
 * The provider location to search by
 * @category Inputs
 * @title SearchPosition
 * @excerpt Position coordinates for location-based searches
 */
export type SearchPosition = {
    /**
     * Latitude
     */
    lat: number;
    /**
     * Longitude
     */
    lon: number;
    /**
     * Search radius (miles) from the specified lat/lon
     */
    distance?: number;
};
/**
 * Type representing a provider search result sorting
 * @category Inputs
 * @title OrderBy
 * @excerpt Sorting configuration for search results
 */
export type OrderBy = FieldSortOrder<SortField>;
/**
 * Client configuration to use for this call to filter data.
 * @deprecated Internal bwell use only
 * @category Inputs
 * @title SearchHealthResourcesClientInput
 * @excerpt Client configuration for searching health resources
 */
export type SearchHealthResourcesClientInput = {
    config?: string;
    dataSets?: DataSet[];
};
/**
 * Represents the parameters for a search request.
 * @experimental
 * @category Inputs
 * @title SearchHealthResourcesRequestInput
 * @excerpt Input parameters for searching health resources
 */
export type SearchHealthResourcesRequestInput = PagedRequestInput & {
    /**
     * @deprecated Internal bwell use only
     */
    client?: SearchHealthResourcesClientInput[];
    /**
     * The filters to apply to the search.
     */
    filters?: SearchFiltersInput;
    /**
     * Specifies order options for the search.
     */
    orderBy?: OrderBy[];
    /**
     * Provides the main ability to filter searches by a given term.
     * This can be something like an organization name, location, address, or phone number.
     */
    search?: string;
    /**
     * Context to be used for search.
     */
    searchContext?: SearchContext;
    /**
     * The location to search health resources by.
     */
    searchLocation?: SearchLocation;
    /**
     * The user for whom the search is being performed.
     */
    user?: UserInput;
};
/**
 * Request for searching health resources.
 * @experimental
 * @category Requests
 * @title SearchHealthResourcesRequest
 * @excerpt Request class for searching health resources
 */
export declare class SearchHealthResourcesRequest extends PagedRequest<SearchHealthResourcesRequestInput> {
    protected validator: PagedRequestValidator<SearchHealthResourcesRequestInput>;
}
