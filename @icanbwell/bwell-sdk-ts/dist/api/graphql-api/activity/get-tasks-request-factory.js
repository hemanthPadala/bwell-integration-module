var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _GetTasksRequestFactory_instances, _GetTasksRequestFactory_mapStatus, _GetTasksRequestFactory_mapPerformer, _GetTasksRequestFactory_mapStatusValue;
import { isNullOrUndefined } from "../../../utils/type-utils.js";
const PERFORMER_TYPE_SYSTEM = "https://www.icanbwell.com/performerType";
const EXCLUDE_SYSTEM_FILTER = {
    notEquals: {
        system: PERFORMER_TYPE_SYSTEM,
        code: "system", // tasks to be performed by system (vs. user for example)
    },
};
export class GetTasksRequestFactory {
    constructor() {
        _GetTasksRequestFactory_instances.add(this);
    }
    create(request) {
        var _a, _b, _c, _d, _e;
        const req = request.data();
        return {
            id: (_a = req.id) !== null && _a !== void 0 ? _a : null,
            identifier: (_b = req.identifier) !== null && _b !== void 0 ? _b : null,
            code: (_c = req.code) !== null && _c !== void 0 ? _c : null,
            tag: (_d = req.tag) !== null && _d !== void 0 ? _d : null,
            status: __classPrivateFieldGet(this, _GetTasksRequestFactory_instances, "m", _GetTasksRequestFactory_mapStatus).call(this, req.status),
            performer: __classPrivateFieldGet(this, _GetTasksRequestFactory_instances, "m", _GetTasksRequestFactory_mapPerformer).call(this, req.performer),
            subject: (_e = req.subject) !== null && _e !== void 0 ? _e : null, // Note: No default applied here
            page: req.page,
            pageSize: req.pageSize,
            _total: "accurate",
        };
    }
}
_GetTasksRequestFactory_instances = new WeakSet(), _GetTasksRequestFactory_mapStatus = function _GetTasksRequestFactory_mapStatus(status) {
    var _a;
    if (isNullOrUndefined(status)) {
        return null;
    }
    return {
        value: (status === null || status === void 0 ? void 0 : status.value) ? __classPrivateFieldGet(this, _GetTasksRequestFactory_instances, "m", _GetTasksRequestFactory_mapStatusValue).call(this, status === null || status === void 0 ? void 0 : status.value) : undefined,
        values: (_a = status === null || status === void 0 ? void 0 : status.values) === null || _a === void 0 ? void 0 : _a.map((val) => __classPrivateFieldGet(this, _GetTasksRequestFactory_instances, "m", _GetTasksRequestFactory_mapStatusValue).call(this, val)),
        notEquals: status.notEquals,
    };
}, _GetTasksRequestFactory_mapPerformer = function _GetTasksRequestFactory_mapPerformer(performer) {
    // If no filter given, exclude system tasks by default,
    // else use given filter as-is
    if (isNullOrUndefined(performer === null || performer === void 0 ? void 0 : performer.values)) {
        return EXCLUDE_SYSTEM_FILTER;
    }
    return performer;
}, _GetTasksRequestFactory_mapStatusValue = function _GetTasksRequestFactory_mapStatusValue(val) {
    var _a;
    return Object.assign(Object.assign({}, val), { value: ((_a = val.value) === null || _a === void 0 ? void 0 : _a.toLowerCase().replace(/_/g, "-")) || undefined });
};
