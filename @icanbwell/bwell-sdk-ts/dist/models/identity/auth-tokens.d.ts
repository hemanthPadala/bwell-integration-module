/**
 * AuthTokens model representing the set of authentication tokens required
 * for secure API access and user authentication.
 *
 * @category Models
 * @title AuthTokens
 * @excerpt Authentication tokens for API access
 */
export type AuthTokens = {
    /**
     * The access token used to authenticate API requests. This token provides
     * the necessary authorization to access protected resources.
     */
    accessToken: string;
    /**
     * The identity token containing user identity information and claims.
     * This token is typically used for user identification and authentication.
     */
    idToken: string;
    /**
     * The refresh token used to obtain new access tokens when the current
     * access token expires, enabling seamless token renewal.
     */
    refreshToken: string;
};
