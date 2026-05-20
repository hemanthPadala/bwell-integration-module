export type OAuthCredentials = {
    token: string;
};
export type UserPassCredentials = {
    username: string;
    password: string;
};
export type AuthCodeCredentials = {
    authCode: string;
};
export type Credentials = OAuthCredentials | UserPassCredentials | AuthCodeCredentials;
export declare function isOauthCredentials(credentials: Credentials): credentials is OAuthCredentials;
export declare function isUserPassCredentials(credentials: Credentials): credentials is UserPassCredentials;
export declare function isAuthCodeCredentials(credentials: Credentials): credentials is AuthCodeCredentials;
