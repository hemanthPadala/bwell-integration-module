import { GetEncountersQueryVariables } from "../../../graphql/operations/types.js";
import { RequestFactory } from "../../../requests/index.js";
import { HealthDataRequest } from "../../base/index.js";
export declare class GetEncountersRequestFactory implements RequestFactory<HealthDataRequest, GetEncountersQueryVariables> {
    #private;
    create(request: HealthDataRequest): GetEncountersQueryVariables;
}
