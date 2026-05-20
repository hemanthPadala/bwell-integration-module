/**
 * @see https://nodejs.org/api/process.html#processversions
 */
function isNode() {
    var _a;
    // Even when testing in a JSDom environment, the process variable still exists
    // so its dificult to purely test this branch
    /* istanbul ignore next */
    const nodeProcessIsAbsent = 
    // process isn't a native global variable in browsers
    typeof process === "undefined" ||
        // Sometimes webpack or other build systems will inject process as a global
        // so lets check that .versions.node does not exist.
        ((_a = process.versions) === null || _a === void 0 ? void 0 : _a.node) === undefined;
    return !nodeProcessIsAbsent;
}
function isBrowser() {
    return typeof window !== "undefined";
}
/**
 * Determines which JavaScript runtime the SDK is being used in.
 */
export function getRuntime() {
    /**
     *  Need to ensure that the browser runtime check is ran first since running tests
     *  in jest jsdom environment is still technically in a node environment.
     *  When tests are ran in jsdom environment, isBrowser will return true, but
     *  so will isNode whereas when tests are ran in a node jest environment, isBrowser
     *  will return false.
     */
    if (isBrowser()) {
        return "browser";
    }
    if (isNode()) {
        return "node";
    }
    // This is not very testable as we don't have a jest environment that is not
    // browser-like or node-like available to us.
    /* istanbul ignore next */
    throw new Error("Invalid runtime");
}
export function executeForRuntime(runtimeExecutor) {
    switch (getRuntime()) {
        case "browser":
            return runtimeExecutor.browser();
        case "node":
            return runtimeExecutor.node();
    }
}
