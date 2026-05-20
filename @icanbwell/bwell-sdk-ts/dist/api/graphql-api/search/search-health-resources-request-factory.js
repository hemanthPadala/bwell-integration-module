var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _SearchHealthResourcesRequestFactory_instances, _SearchHealthResourcesRequestFactory_createOrderBy;
import { DEFAULT_PAGE_SIZE } from "../../../requests/index.js";
import { isNullOrUndefined } from "../../../utils/type-utils.js";
/**
 * Factory to create GraphQL query variables for searching health resources.
 */
export class SearchHealthResourcesRequestFactory {
    constructor() {
        _SearchHealthResourcesRequestFactory_instances.add(this);
    }
    /**
     * Creates a SearchHealthResourcesQueryVariables object from a SearchHealthResourcesRequest.
     * @param request - The request containing search parameters.
     * @returns An object containing the search input for the GraphQL query.
     */
    create(request) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        const input = request.data();
        return {
            searchInput: {
                // Default search health resources client to NPPES and ConnectHub
                client: (_a = input.client) !== null && _a !== void 0 ? _a : [{ dataSets: ["NPPES", "CONNECTHUB"] }],
                filters: (_b = input.filters) !== null && _b !== void 0 ? _b : null,
                orderBy: __classPrivateFieldGet(this, _SearchHealthResourcesRequestFactory_instances, "m", _SearchHealthResourcesRequestFactory_createOrderBy).call(this, input.orderBy),
                paging: {
                    pageNumber: (_c = input.page) !== null && _c !== void 0 ? _c : null,
                    pageSize: (_d = input.pageSize) !== null && _d !== void 0 ? _d : DEFAULT_PAGE_SIZE,
                },
                search: (_e = input.search) !== null && _e !== void 0 ? _e : null,
                searchContext: (_f = input.searchContext) !== null && _f !== void 0 ? _f : null,
                searchLocation: (_g = input.searchLocation) !== null && _g !== void 0 ? _g : null,
                user: (_h = input.user) !== null && _h !== void 0 ? _h : null,
            },
        };
    }
}
_SearchHealthResourcesRequestFactory_instances = new WeakSet(), _SearchHealthResourcesRequestFactory_createOrderBy = function _SearchHealthResourcesRequestFactory_createOrderBy(orderBy) {
    if (isNullOrUndefined(orderBy)) {
        return null;
    }
    return orderBy.map((order) => {
        var _a, _b;
        return ({
            field: (_a = order.field) === null || _a === void 0 ? void 0 : _a.toUpperCase(),
            order: (_b = order.order) === null || _b === void 0 ? void 0 : _b.toUpperCase(),
        });
    });
};
