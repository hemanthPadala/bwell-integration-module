/**
 * Create guest access token result type
 * @internal
 */
export type CreateGuestAccessTokenResults = {
    accessToken: string;
    refreshToken: string;
    identityToken: string;
    tokenType: string;
    issuedAt: number;
    expiresIn: number;
};
