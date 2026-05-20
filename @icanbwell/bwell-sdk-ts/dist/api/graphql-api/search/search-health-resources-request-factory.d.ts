import { SearchHealthResourcesQueryVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { SearchHealthResourcesRequest } from "../../base/index.js";
/**
 * Factory to create GraphQL query variables for searching health resources.
 */
export declare class SearchHealthResourcesRequestFactory implements RequestFactory<SearchHealthResourcesRequest, SearchHealthResourcesQueryVariables> {
    #private;
    /**
     * Creates a SearchHealthResourcesQueryVariables object from a SearchHealthResourcesRequest.
     * @param request - The request containing search parameters.
     * @returns An object containing the search input for the GraphQL query.
     */
    create(request: SearchHealthResourcesRequest): SearchHealthResourcesQueryVariables;
}
