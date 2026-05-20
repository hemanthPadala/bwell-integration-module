import { GetExplanationOfBenefitsQueryVariables } from "../../../graphql/operations/types.js";
import type { RequestFactory } from "../../../requests/request.js";
import { ExplanationOfBenefitsRequest } from "../../base/financial/explanation-of-benefit-request.js";
/**
 * Factory to create ExplanationOfBenefit GraphQL variables from ExplanationOfBenefitsRequest.
 */
export declare class ExplanationOfBenefitsRequestFactory implements RequestFactory<ExplanationOfBenefitsRequest, GetExplanationOfBenefitsQueryVariables> {
    create(request: ExplanationOfBenefitsRequest): GetExplanationOfBenefitsQueryVariables;
}
