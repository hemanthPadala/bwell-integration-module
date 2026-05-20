import type { DataConnectionStatus, SyncStatus } from "../enums/index.js";
import type { BaseConnection } from "./base-connection.js";
/**
 * Connection model representing a healthcare provider connection with full status information.
 * Contains comprehensive information about connection state and synchronization status.
 *
 * @category Models
 * @title Connection
 * @excerpt Connection model representing a healthcare provider connection with...
 */
export type Connection = BaseConnection & {
    /**
     * The current authentication status of the connection.
     */
    status: DataConnectionStatus | null;
    /**
     * The current synchronization status of the data pipeline.
     */
    syncStatus: SyncStatus | null;
    /**
     * The timestamp when the status was last updated.
     */
    statusUpdated: string | null;
    /**
     * The timestamp of the last successful data synchronization.
     */
    lastSynced: string | null;
    /**
     * The timestamp when the connection was created.
     */
    created: string;
};
