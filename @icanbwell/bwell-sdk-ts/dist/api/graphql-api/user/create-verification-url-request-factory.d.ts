import { CreateVerificationUrlMutationVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { CreateVerificationUrlRequest } from "../../base/user/index.js";
export declare class CreateVerificationUrlRequestFactory implements RequestFactory<CreateVerificationUrlRequest, CreateVerificationUrlMutationVariables> {
    create(request: CreateVerificationUrlRequest): CreateVerificationUrlMutationVariables;
}
