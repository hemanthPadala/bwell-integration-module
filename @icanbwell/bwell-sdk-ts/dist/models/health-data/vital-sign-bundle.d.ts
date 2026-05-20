import { EntryBundle, HealthDataResponse } from "../common/bundle.js";
import { Observation } from "../index.js";
/**
 * Bundle of vital sign search results.
 *
 * @category Models
 * @title VitalSignBundle
 * @excerpt Bundle of vital sign search results
 */
export type VitalSignBundle = EntryBundle<Observation>;
/**
 * Response for vital sign search results with paging info.
 *
 * @category Models
 * @title VitalSignResponse
 * @excerpt Response for vital sign search results with paging info.
 */
export type VitalSignResponse = HealthDataResponse<Observation>;
