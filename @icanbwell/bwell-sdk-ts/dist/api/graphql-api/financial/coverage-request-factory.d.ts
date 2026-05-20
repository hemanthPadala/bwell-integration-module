import type { GetCoveragesQueryVariables } from "../../../graphql/operations/types.js";
import type { RequestFactory } from "../../../requests/request.js";
import { CoveragesRequest } from "../../base/financial/coverage-request.js";
/**
 * Factory to create Coverage GraphQL variables from CoveragesRequest.
 */
export declare class CoveragesRequestFactory implements RequestFactory<CoveragesRequest, GetCoveragesQueryVariables> {
    create(request: CoveragesRequest): GetCoveragesQueryVariables;
}
