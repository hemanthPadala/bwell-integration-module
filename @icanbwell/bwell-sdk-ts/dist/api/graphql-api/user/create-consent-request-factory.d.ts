import { CreateConsentMutationVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { CreateConsentRequest } from "../../base/user/index.js";
export declare class CreateConsentRequestFactory implements RequestFactory<CreateConsentRequest, CreateConsentMutationVariables> {
    create(request: CreateConsentRequest): CreateConsentMutationVariables;
}
