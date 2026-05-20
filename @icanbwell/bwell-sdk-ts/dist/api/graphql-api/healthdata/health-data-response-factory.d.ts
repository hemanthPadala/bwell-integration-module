import { EntryBundle, GroupedHealthDataResponse, HealthDataResponse, ResourceBundle } from "../../../models/common/bundle.js";
import { PagedRequest } from "../../../requests/index.js";
import { HealthDataResponseFactory } from "../../base/index.js";
export declare class GraphQLHealthDataResponseFactory implements HealthDataResponseFactory {
    #private;
    transformHealthDataResult<T>(bundle: EntryBundle<T>, request: PagedRequest): HealthDataResponse<T>;
    transformGroupQueryResult<T>(bundle: ResourceBundle<T>): GroupedHealthDataResponse<T>;
}
