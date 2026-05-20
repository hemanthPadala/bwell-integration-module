var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _GraphQLApiProvider_logger, _GraphQLApiProvider_graphqlSDK;
import { BwellSdkLanguageManager, } from "../../language/language-manager.js";
import { GraphQLActivityManager } from "./activity/index.js";
import { GraphQLConnectionManager } from "./connection/index.js";
import { GraphQLDeviceManager } from "./device/index.js";
import { GraphQLFinancialManager } from "./financial/index.js";
import { GraphQLHealthSpaceManager } from "./health-space/index.js";
import { GraphQLHealthManager } from "./healthdata/index.js";
import { GraphQLIdentityManager } from "./identity/index.js";
import { GraphQLQuestionnaireManager } from "./questionnaire/index.js";
import { GraphQLSearchManager } from "./search/graphql-search-manager.js";
import { GraphQLUserManager } from "./user/graphql-user-manager.js";
export class GraphQLApiProvider {
    constructor(graphqlSDK, loggerProvider, graphqlClient) {
        _GraphQLApiProvider_logger.set(this, void 0);
        _GraphQLApiProvider_graphqlSDK.set(this, void 0);
        __classPrivateFieldSet(this, _GraphQLApiProvider_logger, loggerProvider.getLogger("GraphQLAPIProvider"), "f");
        __classPrivateFieldSet(this, _GraphQLApiProvider_graphqlSDK, graphqlSDK, "f");
        __classPrivateFieldGet(this, _GraphQLApiProvider_logger, "f").verbose("initializing GraphQLClient");
        this.activity = new GraphQLActivityManager(__classPrivateFieldGet(this, _GraphQLApiProvider_graphqlSDK, "f"), loggerProvider);
        this.connection = new GraphQLConnectionManager(__classPrivateFieldGet(this, _GraphQLApiProvider_graphqlSDK, "f"), loggerProvider);
        this.device = new GraphQLDeviceManager(__classPrivateFieldGet(this, _GraphQLApiProvider_graphqlSDK, "f"), loggerProvider);
        // this.event = new GraphQLEventManager(this.#graphqlSDK, loggerProvider);
        this.financial = new GraphQLFinancialManager(__classPrivateFieldGet(this, _GraphQLApiProvider_graphqlSDK, "f"), loggerProvider);
        this.health = new GraphQLHealthManager(__classPrivateFieldGet(this, _GraphQLApiProvider_graphqlSDK, "f"), loggerProvider);
        this.healthSpace = new GraphQLHealthSpaceManager(__classPrivateFieldGet(this, _GraphQLApiProvider_graphqlSDK, "f"), loggerProvider);
        this.user = new GraphQLUserManager(__classPrivateFieldGet(this, _GraphQLApiProvider_graphqlSDK, "f"), loggerProvider);
        this.search = new GraphQLSearchManager(__classPrivateFieldGet(this, _GraphQLApiProvider_graphqlSDK, "f"), loggerProvider);
        this.questionnaire = new GraphQLQuestionnaireManager(__classPrivateFieldGet(this, _GraphQLApiProvider_graphqlSDK, "f"), loggerProvider);
        this.identity = new GraphQLIdentityManager(__classPrivateFieldGet(this, _GraphQLApiProvider_graphqlSDK, "f"), loggerProvider);
        this.language = new BwellSdkLanguageManager(graphqlClient);
    }
}
_GraphQLApiProvider_logger = new WeakMap(), _GraphQLApiProvider_graphqlSDK = new WeakMap();
