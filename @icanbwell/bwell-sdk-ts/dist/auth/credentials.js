function hasOnlyKeys(object, keys) {
    const objectKeys = Object.keys(object);
    return (objectKeys.length === keys.length &&
        objectKeys.every((key) => keys.includes(key)));
}
export function isOauthCredentials(credentials) {
    return "token" in credentials && hasOnlyKeys(credentials, ["token"]);
}
export function isUserPassCredentials(credentials) {
    return ("username" in credentials &&
        "password" in credentials &&
        hasOnlyKeys(credentials, ["username", "password"]));
}
export function isAuthCodeCredentials(credentials) {
    return "authCode" in credentials && hasOnlyKeys(credentials, ["authCode"]);
}
