import { GroupedHealthDataResponse, ResourceBundle } from "../common/index.js";
/**
 * Medication knowledge.
 *
 * @category Models
 * @title MedicationKnowledge
 * @excerpt Medication knowledge.
 */
export type MedicationKnowledge = {
    /** Title describing content */
    title: string;
    /** Detailed information about the medication */
    content: string;
};
/**
 * Bundle containing medication knowledge resources with paging information.
 *
 * @category Models
 * @title MedicationKnowledgeResourceBundle
 * @excerpt Bundle containing medication knowledge resources with paging information
 */
export type MedicationKnowledgeResourceBundle = ResourceBundle<MedicationKnowledge>;
/**
 * Response type for medication knowledge.
 *
 * @category Models
 * @title MedicationGroupsResponse
 * @excerpt Response type for medication knowledge.
 */
export type MedicationKnowledgeResponse = GroupedHealthDataResponse<MedicationKnowledge>;
