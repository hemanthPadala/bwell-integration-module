import { EntryBundle, HealthDataResponse, IdentifiedResourceEntry } from "../common/bundle.js";
import { ExplanationOfBenefit } from "./explanation-of-benefit.js";
/**
 * Entry in an explanation of benefit bundle with resource and metadata.
 *
 * @category Models
 * @title ExplanationOfBenefitEntry
 * @excerpt Entry in an explanation of benefit bundle
 */
export type ExplanationOfBenefitEntry = IdentifiedResourceEntry<ExplanationOfBenefit>;
/**
 * Bundle of explanation of benefit search results.
 *
 * @category Models
 * @title ExplanationOfBenefitBundle
 * @excerpt Bundle of explanation of benefit search results
 */
export type ExplanationOfBenefitBundle = EntryBundle<ExplanationOfBenefit>;
/**
 * Response for explanation of benefit  search results with paging info.
 *
 * @category Models
 * @title ExplanationOfBenefitResponse
 * @excerpt Response for explanation of benefit  search results with paging info.
 */
export type ExplanationOfBenefitResponse = HealthDataResponse<ExplanationOfBenefit>;
