var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _GetEncountersRequestFactory_instances, _GetEncountersRequestFactory_compileSearchValues;
import { BWellTransactionResult } from "../../../results/bwell-transaction-result.js";
import { base64Decode } from "../../../utils/base64.js";
import { getSearchTokenValues, parseJSONCodings, } from "../../../utils/index.js";
import { isNotNullOrUndefined, isNullOrUndefined, } from "../../../utils/type-utils.js";
import { toSortString } from "./health-data-request-factory.js";
export class GetEncountersRequestFactory {
    constructor() {
        _GetEncountersRequestFactory_instances.add(this);
    }
    create(request) {
        var _a, _b, _c, _d, _e, _f;
        const input = request.data();
        let params = null;
        if (!isNullOrUndefined(input.groupCode)) {
            // Each groupcode search token value is a base64 encoded array
            // of coding objects containing a class coding and type coding(s).
            // Aggregate these into `class` and `type` FHIR search tokens.
            const groupCodes = getSearchTokenValues(input.groupCode);
            const compileResults = __classPrivateFieldGet(this, _GetEncountersRequestFactory_instances, "m", _GetEncountersRequestFactory_compileSearchValues).call(this, groupCodes);
            params = compileResults.data();
        }
        return {
            id: input.ids ? { values: input.ids } : null,
            page: input.page,
            pageSize: input.pageSize,
            lastUpdated: (_a = input.lastUpdated) !== null && _a !== void 0 ? _a : null,
            sort: (_c = (_b = input.sort) === null || _b === void 0 ? void 0 : _b.map((sort) => toSortString(sort))) !== null && _c !== void 0 ? _c : null,
            status: (_d = input.status) !== null && _d !== void 0 ? _d : null,
            class: (_e = params === null || params === void 0 ? void 0 : params.class) !== null && _e !== void 0 ? _e : null,
            type: (_f = params === null || params === void 0 ? void 0 : params.type) !== null && _f !== void 0 ? _f : null,
            total: "accurate",
        };
    }
}
_GetEncountersRequestFactory_instances = new WeakSet(), _GetEncountersRequestFactory_compileSearchValues = function _GetEncountersRequestFactory_compileSearchValues(groupCodes) {
    var _a, _b;
    const classes = [];
    const types = [];
    // Aggregate class and types from across  all group code values.
    for (const group of groupCodes) {
        const decodeResult = parseJSONCodings(base64Decode(group));
        if (decodeResult.failure()) {
            return decodeResult.intoFailure();
        }
        const [classCoding, ...typeCodings] = decodeResult.data();
        if (isNotNullOrUndefined(classCoding)) {
            classes.push({
                system: (_a = classCoding.system) !== null && _a !== void 0 ? _a : undefined,
                code: (_b = classCoding.code) !== null && _b !== void 0 ? _b : undefined,
            });
        }
        if (typeCodings.length > 0) {
            types.push(...typeCodings.map((coding) => {
                var _a, _b;
                return ({
                    system: (_a = coding.system) !== null && _a !== void 0 ? _a : undefined,
                    code: (_b = coding.code) !== null && _b !== void 0 ? _b : undefined,
                });
            }));
        }
    }
    return BWellTransactionResult.success({
        class: {
            values: classes,
        },
        type: {
            values: types,
        },
    });
};
