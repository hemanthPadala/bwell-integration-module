export class SubmitProviderForReviewRequestFactory {
    create(request) {
        var _a, _b, _c, _d;
        const input = request.data();
        return {
            institution: (_a = input.institution) !== null && _a !== void 0 ? _a : null,
            provider: (_b = input.provider) !== null && _b !== void 0 ? _b : null,
            city: (_c = input.city) !== null && _c !== void 0 ? _c : null,
            state: (_d = input.state) !== null && _d !== void 0 ? _d : null,
        };
    }
}
