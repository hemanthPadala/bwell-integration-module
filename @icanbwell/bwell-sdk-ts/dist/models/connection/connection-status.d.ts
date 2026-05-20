import type { DataConnectionStatus } from "../enums/index.js";
/**
 * Connection status result model.
 * Represents the status of a connection operation (disconnect/delete).
 *
 * @category Models
 * @title ConnectionStatus
 * @excerpt Connection status result model
 */
export interface ConnectionStatus {
    /** Current status of the connection */
    status: DataConnectionStatus | null;
    /** Timestamp when the status was last updated */
    statusUpdated: string;
}
