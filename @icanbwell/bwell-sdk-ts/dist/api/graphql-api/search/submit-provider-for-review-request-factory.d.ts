import { RequestConnectionMutationVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { SubmitProviderForReviewRequest } from "../../base/search/index.js";
export declare class SubmitProviderForReviewRequestFactory implements RequestFactory<SubmitProviderForReviewRequest, RequestConnectionMutationVariables> {
    create(request: SubmitProviderForReviewRequest): RequestConnectionMutationVariables;
}
