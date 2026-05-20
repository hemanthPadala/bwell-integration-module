import { EntryBundle, HealthDataResponse } from "../common/bundle.js";
import { Observation } from "../index.js";
/**
 * Bundle of device metric search results (non-lab observations).
 *
 * @category Models
 * @title DeviceMetricBundle
 * @excerpt Bundle of device metric search results
 */
export type DeviceMetricBundle = EntryBundle<Observation>;
/**
 * Response for device metric search results with paging info (non-lab observations).
 *
 * @category Models
 * @title DeviceMetricResponse
 * @excerpt Response for device metric search results with paging info.
 */
export type DeviceMetricResponse = HealthDataResponse<Observation>;
