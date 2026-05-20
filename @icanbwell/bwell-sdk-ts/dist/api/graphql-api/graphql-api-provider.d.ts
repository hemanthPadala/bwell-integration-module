import type { GraphQLClient } from "graphql-request";
import { LanguageManager } from "../../language/language-manager.js";
import type { LoggerProvider } from "../../logger/index.js";
import type { ApiProvider } from "../base/api-provider.js";
import { FinancialManager } from "../base/financial/index.js";
import { HealthManager } from "../base/health-data/index.js";
import { IdentityManager } from "../base/identity/index.js";
import { ActivityManager, ConnectionManager, DeviceManager, HealthSpaceManager, QuestionnaireManager, SearchManager, UserManager } from "../base/index.js";
import type { GraphQLSdk } from "./graphql-sdk/index.js";
export declare class GraphQLApiProvider implements ApiProvider {
    #private;
    readonly financial: FinancialManager;
    readonly health: HealthManager;
    readonly healthSpace: HealthSpaceManager;
    readonly user: UserManager;
    readonly device: DeviceManager;
    readonly connection: ConnectionManager;
    readonly activity: ActivityManager;
    readonly search: SearchManager;
    readonly questionnaire: QuestionnaireManager;
    readonly language: LanguageManager;
    readonly identity: IdentityManager;
    constructor(graphqlSDK: GraphQLSdk, loggerProvider: LoggerProvider, graphqlClient: GraphQLClient);
}
