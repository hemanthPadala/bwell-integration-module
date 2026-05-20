import { GraphQLError } from "graphql";
import { GraphQLClient, RequestMiddleware } from "graphql-request";
import { Sdk } from "../../../graphql/index.js";
import type { Language } from "../../../language/language-manager.js";
import { TokenManager } from "../../../tokens/index.js";
import type { Nullable } from "../../../utils/type-utils.js";
export type GraphQLSdk<K extends keyof Sdk = keyof Sdk> = Pick<Sdk, K>;
export type GraphQLSdkResponse<T> = {
    data: T;
    errors?: GraphQLError[];
    extensions?: unknown;
    headers: Headers;
    status: number;
};
export type GraphQLClientInitializeResult = {
    client: GraphQLClient;
    sdk: GraphQLSdk;
};
export declare function graphQLSDKFactory(endpoint: string, tokenManager?: TokenManager, language?: Nullable<Language>): GraphQLClientInitializeResult;
/**
 * Create a graphql-request request middleware that uses the provided token manager
 * to get the authed user's accessToken
 *
 * @see https://github.com/jasonkuhrt/graphql-request/blob/main/examples/other-middleware.ts#L34
 */
export declare function createAuthMiddleware(tokenManager: TokenManager): RequestMiddleware;
