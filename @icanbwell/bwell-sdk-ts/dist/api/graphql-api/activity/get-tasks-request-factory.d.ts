import { GetTasksQueryVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { GetTasksRequest } from "../../base/index.js";
export declare class GetTasksRequestFactory implements RequestFactory<GetTasksRequest, GetTasksQueryVariables> {
    #private;
    create(request: GetTasksRequest): GetTasksQueryVariables;
}
