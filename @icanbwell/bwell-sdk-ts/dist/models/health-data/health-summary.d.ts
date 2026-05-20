import { HealthSummaryCategory } from "../../graphql/schema.js";
/**
 * Represents a health summary with resource groups and counts.
 * Maps directly to GraphQL GetHealthSummaryQueryResults structure.
 *
 * @category Models
 * @title HealthSummary
 * @excerpt Represents a health summary with resource groups and counts
 */
export type HealthSummary = {
    /** Array of health resource categories with counts */
    resources: {
        /** The category of health resource */
        category: HealthSummaryCategory | null;
        /** Total count for this category */
        total: number | null;
    }[];
};
