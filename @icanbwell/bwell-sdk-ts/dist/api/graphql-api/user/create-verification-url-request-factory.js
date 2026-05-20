export class CreateVerificationUrlRequestFactory {
    create(request) {
        var _a, _b;
        const input = request.data();
        return {
            callbackURL: (_a = input.callbackUrl) !== null && _a !== void 0 ? _a : null,
            includeAttributeMatchingCheck: (_b = input.includeAttributeMatchingCheck) !== null && _b !== void 0 ? _b : null,
        };
    }
}
