/**
 * Converts a field sort order to a FHIR string representation.
 * @param ordering The field sort order to convert.
 * @returns The string representation of the field sort order.
 */
export function toSortString(ordering) {
    const prefix = ordering.order === "asc" ? "+" : "-";
    return `${prefix}${ordering.field}`;
}
export class HealthDataRequestFactory {
    create(request) {
        var _a, _b, _c, _d, _e;
        const input = request.data();
        return {
            id: input.ids ? { values: input.ids } : null,
            page: input.page,
            pageSize: input.pageSize,
            code: (_a = input.groupCode) !== null && _a !== void 0 ? _a : null,
            lastUpdated: (_b = input.lastUpdated) !== null && _b !== void 0 ? _b : null,
            sort: (_d = (_c = input.sort) === null || _c === void 0 ? void 0 : _c.map((sort) => toSortString(sort))) !== null && _d !== void 0 ? _d : null,
            status: (_e = input.status) !== null && _e !== void 0 ? _e : null,
            total: "accurate",
        };
    }
}
