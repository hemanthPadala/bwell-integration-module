var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _GraphQLHealthDataResponseFactory_instances, _GraphQLHealthDataResponseFactory_getPagingInfo;
import { isNotNullOrUndefined, isNullOrUndefined, } from "../../../utils/type-utils.js";
export class GraphQLHealthDataResponseFactory {
    constructor() {
        _GraphQLHealthDataResponseFactory_instances.add(this);
    }
    transformHealthDataResult(bundle, request) {
        return {
            id: bundle.id,
            entry: bundle.entry,
            total: bundle.total,
            pagingInfo: __classPrivateFieldGet(this, _GraphQLHealthDataResponseFactory_instances, "m", _GraphQLHealthDataResponseFactory_getPagingInfo).call(this, bundle, request),
        };
    }
    transformGroupQueryResult(bundle) {
        var _a, _b, _c, _d;
        const { paging_info } = bundle;
        return {
            resources: bundle.resources,
            pagingInfo: {
                pageNumber: (_a = paging_info === null || paging_info === void 0 ? void 0 : paging_info.page_number) !== null && _a !== void 0 ? _a : null,
                pageSize: (_b = paging_info === null || paging_info === void 0 ? void 0 : paging_info.page_size) !== null && _b !== void 0 ? _b : null,
                totalItems: (_c = paging_info === null || paging_info === void 0 ? void 0 : paging_info.total_items) !== null && _c !== void 0 ? _c : null,
                totalPages: (_d = paging_info === null || paging_info === void 0 ? void 0 : paging_info.total_pages) !== null && _d !== void 0 ? _d : null,
            },
        };
    }
}
_GraphQLHealthDataResponseFactory_instances = new WeakSet(), _GraphQLHealthDataResponseFactory_getPagingInfo = function _GraphQLHealthDataResponseFactory_getPagingInfo(bundle, request) {
    var _a;
    const req = request.data();
    const total = bundle.total;
    // Without a request, we can't det. what page size or item count
    // was sent/retrieved by the server. Instead, return only what we
    // know instead of using potentially inaccurate defaults.
    if (isNullOrUndefined(req)) {
        return {
            pageNumber: 0,
            pageSize: null,
            totalItems: total !== null && total !== void 0 ? total : null,
            totalPages: null,
        };
    }
    // Else, use request data to calculate paging info:
    return {
        pageNumber: req.page,
        pageSize: (_a = req.pageSize) !== null && _a !== void 0 ? _a : null,
        totalItems: total !== null && total !== void 0 ? total : null,
        totalPages: isNotNullOrUndefined(total) && req.pageSize > 0
            ? Math.ceil(total / req.pageSize)
            : null,
    };
};
