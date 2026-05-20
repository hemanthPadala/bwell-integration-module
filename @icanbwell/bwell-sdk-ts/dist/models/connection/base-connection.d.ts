import type { ConnectionCategory, DataConnectionType } from "../enums/index.js";
/**
 * Base connection interface containing common fields shared by all connection types.
 * This interface provides the foundational properties that all connection models inherit.
 *
 * @category Models
 * @title BaseConnection
 * @excerpt Base connection interface containing common fields shared by...
 */
export interface BaseConnection {
    /**
     * The unique identifier for the connection.
     */
    id: string;
    /**
     * The display name of the connection.
     */
    name: string;
    /**
     * The category of the connection (Basic or OAuth).
     */
    category: ConnectionCategory;
    /**
     * The type of data source connection.
     */
    type: DataConnectionType;
}
