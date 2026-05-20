import type { ConnectionCategory, DataConnectionType } from "../enums/index.js";
/**
 * DataSource model representing information about a healthcare provider connection.
 * Contains basic metadata about available data sources for connection.
 *
 * @category Models
 * @title DataSource
 * @excerpt DataSource model representing information about a healthcare provider...
 */
export type DataSource = {
    /**
     * The unique identifier for the data source.
     */
    id: string;
    /**
     * The display name of the data source.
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
};
