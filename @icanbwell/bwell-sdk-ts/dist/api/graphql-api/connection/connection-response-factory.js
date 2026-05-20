var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _GraphQLGetMemberConnectionsBWellResponseFactory_instances, _GraphQLGetMemberConnectionsBWellResponseFactory_buildFromSubscription, _GraphQLGetMemberConnectionsBWellResponseFactory_getEventTimestamp;
import { BWellQueryResult, } from "../../../results/index.js";
import { isNotNullOrUndefined, isNullOrUndefined, } from "../../../utils/type-utils.js";
export class GraphQLGetMemberConnectionsBWellResponseFactory {
    constructor() {
        _GraphQLGetMemberConnectionsBWellResponseFactory_instances.add(this);
    }
    create(result) {
        var _a, _b;
        const connections = [];
        const subscriptions = (_b = (_a = result.data) === null || _a === void 0 ? void 0 : _a.subscriptions) === null || _b === void 0 ? void 0 : _b.entry;
        if (isNullOrUndefined(subscriptions) || subscriptions.length === 0) {
            return new BWellQueryResult(connections, result.error);
        }
        for (const subscription of subscriptions) {
            if (isNullOrUndefined(subscription)) {
                continue;
            }
            const connection = __classPrivateFieldGet(this, _GraphQLGetMemberConnectionsBWellResponseFactory_instances, "m", _GraphQLGetMemberConnectionsBWellResponseFactory_buildFromSubscription).call(this, subscription);
            if (isNotNullOrUndefined(connection)) {
                connections.push(connection);
            }
        }
        return new BWellQueryResult(connections, result.error);
    }
}
_GraphQLGetMemberConnectionsBWellResponseFactory_instances = new WeakSet(), _GraphQLGetMemberConnectionsBWellResponseFactory_buildFromSubscription = function _GraphQLGetMemberConnectionsBWellResponseFactory_buildFromSubscription(subscription) {
    var _a, _b, _c;
    const subscriptionStatus = (_b = (_a = subscription === null || subscription === void 0 ? void 0 : subscription.resource) === null || _a === void 0 ? void 0 : _a.subscriptionStatus) === null || _b === void 0 ? void 0 : _b[0];
    if (isNullOrUndefined(subscriptionStatus)) {
        return null;
    }
    const extensions = subscriptionStatus === null || subscriptionStatus === void 0 ? void 0 : subscriptionStatus.extension;
    if (isNullOrUndefined(extensions) || extensions.length === 0) {
        return null;
    }
    const events = subscriptionStatus.notificationEvent;
    if (isNullOrUndefined(events) || events.length === 0) {
        return null;
    }
    const connection = {};
    // Map extensions to connection fields
    for (const extension of extensions) {
        const extensionKey = extension === null || extension === void 0 ? void 0 : extension.id;
        const extensionValue = extension === null || extension === void 0 ? void 0 : extension.valueString;
        if (isNullOrUndefined(extensionKey) ||
            isNullOrUndefined(extensionValue)) {
            continue;
        }
        switch (extensionKey) {
            case "service_slug":
                connection.id = extensionValue;
                break;
            case "token-status":
                connection.status = extensionValue;
                break;
            case "connection_name":
                connection.name = extensionValue;
                break;
            case "connection_type": // mapped to category
                connection.category =
                    extensionValue.toLowerCase() === "hapi" ? "BASIC" : "OAUTH";
                break;
            case "category": // mapped to type
                connection.type = extensionValue;
                break;
            case "data-connection-status":
                connection.syncStatus = extensionValue;
                break;
            default:
                break;
        }
    }
    // Timestamp when subscription status last updated
    connection.statusUpdated = ((_c = subscriptionStatus.meta) === null || _c === void 0 ? void 0 : _c.lastUpdated) || null;
    // Timestamp when connection token was created (required)
    connection.created = __classPrivateFieldGet(this, _GraphQLGetMemberConnectionsBWellResponseFactory_instances, "m", _GraphQLGetMemberConnectionsBWellResponseFactory_getEventTimestamp).call(this, "created-date", events);
    // Timestamp when data was last synchronized by pipeline
    const dataLastUpdated = __classPrivateFieldGet(this, _GraphQLGetMemberConnectionsBWellResponseFactory_instances, "m", _GraphQLGetMemberConnectionsBWellResponseFactory_getEventTimestamp).call(this, "data-last-updated", events);
    const dataRetrievalEnd = __classPrivateFieldGet(this, _GraphQLGetMemberConnectionsBWellResponseFactory_instances, "m", _GraphQLGetMemberConnectionsBWellResponseFactory_getEventTimestamp).call(this, "data-retrieval-end", events);
    connection.lastSynced = dataLastUpdated || dataRetrievalEnd || null;
    // Errors reported by pipeline during data ingest
    connection.syncError = subscriptionStatus === null || subscriptionStatus === void 0 ? void 0 : subscriptionStatus.error;
    // Validate connection object
    if (isNullOrUndefined(connection.id) ||
        isNullOrUndefined(connection.name) ||
        isNullOrUndefined(connection.category) ||
        isNullOrUndefined(connection.type) ||
        isNullOrUndefined(connection.created)) {
        return null;
    }
    return connection;
}, _GraphQLGetMemberConnectionsBWellResponseFactory_getEventTimestamp = function _GraphQLGetMemberConnectionsBWellResponseFactory_getEventTimestamp(id, events) {
    var _a;
    return (_a = events.find((e) => (e === null || e === void 0 ? void 0 : e.id) === id)) === null || _a === void 0 ? void 0 : _a.timestamp;
};
