import { GroupedHealthDataResponse, ResourceBundle } from "../index.js";
/**
 * Lab knowledge resource.
 *
 * @category Models
 * @title LabKnowledge
 * @excerpt Lab knowledge resource containing content information about a lab.
 */
export type LabKnowledge = {
    /** Detailed information about the lab */
    content: string;
};
/**
 * Bundle containing lab knowledge resources with paging information.
 *
 * @category Models
 * @title LabKnowledgeResourceBundle
 * @excerpt Bundle containing lab knowledge resources with paging information
 */
export type LabKnowledgeResourceBundle = ResourceBundle<LabKnowledge>;
/**
 * Response type for lab knowledge.
 *
 * @category Models
 * @title LabKnowledgeResponse
 * @excerpt Response type for lab knowledge.
 */
export type LabKnowledgeResponse = GroupedHealthDataResponse<LabKnowledge>;
