import { LoggerProvider } from "../../../logger/index.js";
import type { Connection, ConnectionStatus, DataSource, MemberConnection, OAuthUrl } from "../../../models/index.js";
import { BWellQueryResult, BWellTransactionResult } from "../../../results/index.js";
import { ConnectionManager, ConnectionRequest, DataSourceRequest } from "../../base/connection/index.js";
import { BaseManagerError } from "../../base/errors.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import type { GraphQLSdk } from "../graphql-sdk/index.js";
import { GraphQLGetMemberConnectionsBWellResponseFactory } from "./connection-response-factory.js";
export declare class GraphQLConnectionManager extends GraphQLManager implements ConnectionManager {
    #private;
    constructor(sdk: GraphQLSdk, loggerProvider?: LoggerProvider, memberConnectionsResponseFactory?: GraphQLGetMemberConnectionsBWellResponseFactory);
    getMemberConnections(): Promise<BWellQueryResult<MemberConnection[], BaseManagerError>>;
    getDataSource(request: DataSourceRequest): Promise<BWellQueryResult<DataSource, BaseManagerError>>;
    createConnection(request: ConnectionRequest): Promise<BWellTransactionResult<Connection, BaseManagerError>>;
    disconnectConnection(request: DataSourceRequest): Promise<BWellTransactionResult<ConnectionStatus, BaseManagerError>>;
    deleteConnection(request: DataSourceRequest): Promise<BWellTransactionResult<ConnectionStatus, BaseManagerError>>;
    getOauthUrl(request: DataSourceRequest): Promise<BWellQueryResult<OAuthUrl, BaseManagerError>>;
    activateDirectConnection(request: DataSourceRequest): Promise<BWellTransactionResult<ConnectionStatus, BaseManagerError>>;
}
