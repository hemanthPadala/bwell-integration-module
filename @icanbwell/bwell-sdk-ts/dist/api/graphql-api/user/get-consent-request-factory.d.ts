import { SearchConsentQueryVariables } from "../../../graphql/operations/types.js";
import { GetConsentsRequest, RequestFactory } from "../../../index.js";
export declare class GetConsentRequestFactory implements RequestFactory<GetConsentsRequest, SearchConsentQueryVariables> {
    create(request: GetConsentsRequest): SearchConsentQueryVariables;
}
