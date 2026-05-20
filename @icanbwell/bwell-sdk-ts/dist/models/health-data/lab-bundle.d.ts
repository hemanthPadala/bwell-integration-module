import { EntryBundle, HealthDataResponse, IdentifiedResourceEntry } from "../common/bundle.js";
import { Observation } from "../index.js";
/**
 * Entry in a lab bundle with observation resource and metadata.
 *
 * @category Models
 * @title LabEntry
 * @excerpt Entry in a lab bundle
 */
export type LabEntry = IdentifiedResourceEntry<Observation>;
/**
 * Bundle of lab search results.
 *
 * @category Models
 * @title LabBundle
 * @excerpt Bundle of lab search results
 */
export type LabBundle = EntryBundle<Observation>;
/**
 * Response for lab search results with paging info.
 *
 * @category Models
 * @title LabResponse
 * @excerpt Response for lab search results with paging info.
 */
export type LabResponse = HealthDataResponse<Observation>;
