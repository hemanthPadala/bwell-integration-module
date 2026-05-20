import { CodeableConcept } from "../common/codeable-concept.js";
import type { DataConnectionStatus, SyncStatus } from "../enums/index.js";
import type { BaseConnection } from "./base-connection.js";
/**
 * MemberConnection model representing a member's healthcare provider connection.
 * Contains connection metadata including authentication and synchronization status.
 *
 * @category Models
 * @title MemberConnection
 * @excerpt MemberConnection model representing a member's healthcare provider connection
 */
export type MemberConnection = BaseConnection & {
    /**
     * The authentication token status.
     */
    status: DataConnectionStatus;
    /**
     * The status of the data ingest pipeline.
     */
    syncStatus: SyncStatus;
    /**
     * Errors from the data ingest pipeline.
     */
    syncError: (CodeableConcept | null)[] | null;
    /**
     * The timestamp when connection was created.
     */
    created: string;
    /**
     * The timestamp when connection was last updated.
     */
    statusUpdated: string | null;
    /**
     * The timestamp when data was last synchronized.
     */
    lastSynced: string | null;
};
