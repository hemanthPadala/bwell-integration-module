import { EntryBundle, IdentifiedResourceEntry } from "../common/bundle.js";
import { Coverage } from "./coverage.js";
/**
 * Entry in a coverage bundle with coverage resource and metadata.
 *
 * @category Models
 * @title CoverageEntry
 * @excerpt Entry in a coverage bundle
 */
export type CoverageEntry = IdentifiedResourceEntry<Coverage>;
/**
 * Bundle of coverage search results.
 *
 * @category Models
 * @title CoverageBundle
 * @excerpt Bundle of coverage search results
 */
export type CoverageBundle = EntryBundle<Coverage>;
