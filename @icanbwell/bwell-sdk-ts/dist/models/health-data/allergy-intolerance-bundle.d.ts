import type { EntryBundle } from "../common/index.js";
import { AllergyIntolerance } from "./allergy-intolerance.js";
/**
 * Bundle of allergy intolerance search results.
 * Contains multiple allergy intolerance entries from search operations.
 *
 * @category Models
 * @title AllergyIntoleranceBundle
 * @excerpt Bundle of allergy intolerance search results
 */
export type AllergyIntoleranceBundle = EntryBundle<AllergyIntolerance>;
