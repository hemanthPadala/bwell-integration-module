import { AuthTokens, CreateGuestAccessTokenResults, RefreshTokenResults, SdkConfigurationResult } from "../../../models/identity/index.js";
import type { BWellTransactionResult } from "../../../results/index.js";
import type { BaseManagerError } from "../errors.js";
/**
 * Request for creating guest access tokens
 * @category Requests
 * @title CreateGuestAccessTokenRequest
 * @excerpt Request for creating guest access tokens
 */
export type CreateGuestAccessTokenRequest = {
    clientKey: string;
};
/**
 * Request for OAuth authentication
 * @category Requests
 * @title OauthAuthenticateRequest
 * @excerpt Request for OAuth authentication
 */
export type OauthAuthenticateRequest = {
    clientKey: string;
    jweToken: string;
};
/**
 * Request for username/password authentication
 * @category Requests
 * @title UsernamePasswordAuthenticateRequest
 * @excerpt Request for username/password authentication
 */
export type UsernamePasswordAuthenticateRequest = {
    clientKey: string;
    username: string;
    password: string;
};
/**
 * Request for authorization code authentication
 * @category Requests
 * @title AuthCodeAuthenticateRequest
 * @excerpt Request for authorization code authentication
 */
export type AuthCodeAuthenticateRequest = {
    clientKey: string;
    authCode: string;
};
/**
 * Request for refreshing authentication tokens
 * @category Requests
 * @title RefreshTokensRequest
 * @excerpt Request for refreshing authentication tokens
 */
export type RefreshTokensRequest = {
    refreshToken: string;
    clientKey: string;
};
/**
 * Identity Manager for SDK initialization and authentication.
 * Provides methods for initializing the SDK and managing authentication flows.
 * @category Managers
 */
export interface IdentityManager {
    /**
     * Initializes the SDK configuration.
     * Sets up the SDK with the provided client key and validates access.
     * @example
     * ```typescript
     * await identityManager.initialize('your-client-key');
     * ```
     */
    initialize(clientKey: string): Promise<BWellTransactionResult<SdkConfigurationResult, BaseManagerError>>;
    /**
     * Authenticates using OAuth tokens.
     * Validates OAuth credentials and establishes authenticated session.
     * @example
     * ```typescript
     * const tokens = await identityManager.authenticateWithOauth({
     *   clientKey: 'your-client-key',
     *   jweToken: 'oauth-token'
     * });
     * ```
     */
    authenticateWithOauth(authenticateRequest: OauthAuthenticateRequest): Promise<BWellTransactionResult<AuthTokens, BaseManagerError>>;
    /**
     * Authenticates using username and password.
     * Validates user credentials and establishes authenticated session.
     * @example
     * ```typescript
     * const tokens = await identityManager.authenticateWithUsernamePassword({
     *   clientKey: 'your-client-key',
     *   username: 'user@example.com',
     *   password: 'secure-password'
     * });
     * ```
     */
    authenticateWithUsernamePassword(authenticateRequest: UsernamePasswordAuthenticateRequest): Promise<BWellTransactionResult<AuthTokens, BaseManagerError>>;
    /**
     * Authenticates using authorization code.
     * Exchanges authorization code for access tokens.
     * @example
     * ```typescript
     * const tokens = await identityManager.authenticateWithAuthCode({
     *   clientKey: 'your-client-key',
     *   authCode: 'authorization-code'
     * });
     * ```
     */
    authenticateWithAuthCode(authenticateRequest: AuthCodeAuthenticateRequest): Promise<BWellTransactionResult<AuthTokens, BaseManagerError>>;
    /**
     * Refreshes access tokens using refresh token.
     * Obtains new access tokens without re-authentication.
     * @example
     * ```typescript
     * const newTokens = await identityManager.refreshAccessToken({
     *   clientKey: 'your-client-key',
     *   refreshToken: 'refresh-token'
     * });
     * ```
     */
    refreshAccessToken(refreshTokensRequest: RefreshTokensRequest): Promise<BWellTransactionResult<RefreshTokenResults, BaseManagerError>>;
    /**
     * Creates a guest access token.
     * Generates limited-access tokens for guest users.
     * @example
     * ```typescript
     * const guestToken = await identityManager.createGuestAccessToken({
     *   clientKey: 'your-client-key'
     * });
     * ```
     */
    createGuestAccessToken(createGuestAccessTokenRequest: CreateGuestAccessTokenRequest): Promise<BWellTransactionResult<CreateGuestAccessTokenResults, BaseManagerError>>;
}
