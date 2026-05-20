var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { GraphQLClient } from "graphql-request";
import { getSdk } from "../../../graphql/index.js";
export function graphQLSDKFactory(endpoint, tokenManager, language) {
    let requestMiddleware = undefined;
    if (tokenManager !== undefined) {
        requestMiddleware = createAuthMiddleware(tokenManager);
    }
    const headers = {};
    if (language !== undefined && language !== null) {
        headers["accept-language"] = language;
    }
    const client = new GraphQLClient(endpoint, {
        errorPolicy: "all",
        mode: "cors",
        requestMiddleware,
        headers,
    });
    return { client, sdk: getSdk(client) };
}
/**
 * Create a graphql-request request middleware that uses the provided token manager
 * to get the authed user's accessToken
 *
 * @see https://github.com/jasonkuhrt/graphql-request/blob/main/examples/other-middleware.ts#L34
 */
export function createAuthMiddleware(tokenManager) {
    /**
     * @throws {OperationOutcomeError | InvalidTokenError} if token manager cannot refresh the token
     */
    return (request) => __awaiter(this, void 0, void 0, function* () {
        const accessTokenResult = yield tokenManager.getAccessToken();
        /**
         * If this is an error/failure then .data() will throw the error. We want to
         * do that in this case so the client.request throw the error and we can catch
         * it in the api provider that is using the manager.
         */
        const accessToken = accessTokenResult.data();
        return Object.assign(Object.assign({}, request), { headers: Object.assign(Object.assign({}, request.headers), { Authorization: `Bearer ${accessToken}` }) });
    });
}
