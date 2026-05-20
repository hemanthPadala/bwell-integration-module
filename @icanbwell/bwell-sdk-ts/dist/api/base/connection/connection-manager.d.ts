import type { Connection, ConnectionStatus, DataSource, MemberConnection, OAuthUrl } from "../../../models/index.js";
import type { BWellQueryResult, BWellTransactionResult } from "../../../results/index.js";
import type { BaseManagerError } from "../errors.js";
import { ConnectionRequest, DataSourceRequest } from "./connection-request.js";
/**
 * @private
 */
export declare const MEMBER_CONNECTION_SUBSCRIPTION_STATUS_EXTENSION_ID = "data-connection-status";
/**
 * Connection Manager for data source connections and OAuth management.
 * Provides methods for managing connections to healthcare providers and data sources.
 * @title ConnectionManager
 * @excerpt Connection Manager for data source connections and OAuth management
 * @category Managers
 */
export interface ConnectionManager {
    /**
     * Retrieves a list of MemberConnections resources from a FHIR server.
     * There are no parameters and no request object for this method.
     *
     * @returns {Promise<BWellQueryResult<MemberConnection[]>>} A promise resolving to an object representing the list of MemberConnections resources retrieved, along with potential validation or GraphQL errors.
     */
    getMemberConnections(): Promise<BWellQueryResult<MemberConnection[], BaseManagerError>>;
    /**
     * Retrieves a data source by ID.
     * Gets information about a specific healthcare provider connection.
     * @example
     * ```typescript
     * const dataSource = await sdk.connection.getDataSource(
     *   new DataSourceRequest({
     *     connectionId: 'epic-123'
     *   })
     * );
     * ```
     */
    getDataSource(request: DataSourceRequest): Promise<BWellQueryResult<DataSource, BaseManagerError>>;
    /**
     * Creates a new connection to a healthcare provider.
     * Establishes a connection to retrieve health data.
     * @example
     * ```typescript
     * await sdk.connection.createConnection(
     *   new ConnectionRequest({
     *     connectionId: 'epic-123',
     *     username: 'user',
     *     password: 'pass'
     *   })
     * );
     * ```
     */
    createConnection(request: ConnectionRequest): Promise<BWellTransactionResult<Connection, BaseManagerError>>;
    /**
     * Disconnects an existing connection.
     * Stops data synchronization but preserves existing data.
     * @example
     * ```typescript
     * await sdk.connection.disconnectConnection(
     *   new DataSourceRequest({
     *     connectionId: 'epic-123'
     *   })
     * );
     * ```
     */
    disconnectConnection(request: DataSourceRequest): Promise<BWellTransactionResult<ConnectionStatus, BaseManagerError>>;
    /**
     * Permanently deletes a connection.
     * Removes the connection and all associated data.
     * @example
     * ```typescript
     * await sdk.connection.deleteConnection(
     *   new DataSourceRequest({
     *     connectionId: 'epic-123'
     *   })
     * );
     * ```
     */
    deleteConnection(request: DataSourceRequest): Promise<BWellTransactionResult<ConnectionStatus, BaseManagerError>>;
    /**
     * Retrieves OAuth URL for connection setup.
     * Gets the authorization URL for OAuth-based connections.
     * @example
     * ```typescript
     * const oauthUrl = await sdk.connection.getOauthUrl(
     *   new DataSourceRequest({
     *     connectionId: 'epic-123'
     *   })
     * );
     * ```
     */
    getOauthUrl(request: DataSourceRequest): Promise<BWellQueryResult<OAuthUrl, BaseManagerError>>;
    /**
     * Activates a direct connection.
     * Enables a direct connection to a healthcare provider.
     * @example
     * ```typescript
     * await sdk.connection.activateDirectConnection(
     *   new DataSourceRequest({
     *     connectionId: 'epic-123'
     *   })
     * );
     * ```
     */
    activateDirectConnection(request: DataSourceRequest): Promise<BWellTransactionResult<ConnectionStatus, BaseManagerError>>;
}
