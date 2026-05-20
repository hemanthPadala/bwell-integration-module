import type { ValidationError } from "../../../errors/validation-error.js";
import { type LoggerProvider } from "../../../logger/index.js";
import { HealthResourcesBundle, ProviderReviewResult } from "../../../models/index.js";
import { BWellQueryResult, BWellTransactionResult } from "../../../results/index.js";
import type { BaseManagerError } from "../../base/errors.js";
import type { SearchHealthResourcesRequest, SubmitProviderForReviewRequest } from "../../base/search/index.js";
import { SearchManager } from "../../base/search/search-manager.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import type { GraphQLSdk } from "../graphql-sdk/index.js";
export declare class GraphQLSearchManager extends GraphQLManager implements SearchManager {
    #private;
    constructor(sdk: GraphQLSdk, loggerProvider?: LoggerProvider);
    searchHealthResources(request: SearchHealthResourcesRequest): Promise<BWellQueryResult<HealthResourcesBundle, BaseManagerError | ValidationError>>;
    submitProviderForReview(request: SubmitProviderForReviewRequest): Promise<BWellTransactionResult<ProviderReviewResult, BaseManagerError>>;
}
