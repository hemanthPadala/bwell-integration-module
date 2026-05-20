import { UpdateUserProfileMutationVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { UpdateProfileRequest } from "../../base/user/index.js";
export declare class UpdateProfileRequestFactory implements RequestFactory<UpdateProfileRequest, UpdateUserProfileMutationVariables> {
    #private;
    create(request: UpdateProfileRequest): UpdateUserProfileMutationVariables;
}
