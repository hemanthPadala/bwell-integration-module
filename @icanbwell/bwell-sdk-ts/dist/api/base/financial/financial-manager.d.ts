import { CoverageBundle, ExplanationOfBenefitResponse } from "../../../models/index.js";
import type { BWellQueryResult } from "../../../results/index.js";
import type { BaseManagerError } from "../errors.js";
import { CoveragesRequest } from "./coverage-request.js";
import { ExplanationOfBenefitsRequest } from "./explanation-of-benefit-request.js";
/**
 * Financial Manager for insurance coverage and financial data access.
 * Provides methods for retrieving financial records including coverage information,
 * insurance plans, and payment details.
 * @see https://build.fhir.org/financial-module.html
 * @category Managers
 * @title FinancialManager
 * @excerpt Financial Manager for insurance coverage and financial data access
 */
export interface FinancialManager {
    /**
     * Retrieves a list of coverage resources for the authenticated user.
     * Gets individual coverage records including insurance plans and benefits.
     *
     * @param {CoveragesRequest} request - Request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<CoverageBundle>>} A promise resolving to an object representing the list of coverages retrieved.
     *
     * @example
     * ```typescript
     * const paginatedCoverages = await sdk.financial.getCoverages(
     *   new CoveragesRequest({
     *     page: 0,
     *     pageSize: 10,
     *   })
     * );
     * ```
     */
    getCoverages(request: CoveragesRequest): Promise<BWellQueryResult<CoverageBundle, BaseManagerError>>;
    /**
     * Retrieves a list of explanation of benefit resources for the authenticated user.
     * Gets adjudication details from the processing of claims.
     *
     * @param {ExplanationOfBenefitsRequest} request - Request class instance for specifying the search criteria
     *
     * @returns {Promise<BWellQueryResult<HealthDataResponse<ExplanationOfBenefit>>>} A promise resolving to an object representing the list of explanation of benefits retrieved.
     *
     * @example
     * ```typescript
     * const paginatedEOBs = await sdk.financial.getExplanationOfBenefits(
     *   new ExplanationOfBenefitsRequest({
     *     page: 0,
     *     pageSize: 10,
     *   })
     * );
     * ```
     */
    getExplanationOfBenefits(request: ExplanationOfBenefitsRequest): Promise<BWellQueryResult<ExplanationOfBenefitResponse, BaseManagerError>>;
}
