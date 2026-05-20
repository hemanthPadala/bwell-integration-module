import { LoggerProvider } from "../../../logger/index.js";
import { CoverageBundle, ExplanationOfBenefitResponse } from "../../../models/financial/index.js";
import { BWellQueryResult } from "../../../results/index.js";
import { BaseManagerError } from "../../base/errors.js";
import { CoveragesRequest, ExplanationOfBenefitsRequest, FinancialManager } from "../../base/financial/index.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import type { GraphQLSdk } from "../graphql-sdk/index.js";
export declare class GraphQLFinancialManager extends GraphQLManager implements FinancialManager {
    #private;
    constructor(sdk: GraphQLSdk, loggerProvider?: LoggerProvider);
    getCoverages(request: CoveragesRequest): Promise<BWellQueryResult<CoverageBundle, BaseManagerError>>;
    getExplanationOfBenefits(request: ExplanationOfBenefitsRequest): Promise<BWellQueryResult<ExplanationOfBenefitResponse, BaseManagerError>>;
}
