export type Runtime = "browser" | "node";
/**
 * Determines which JavaScript runtime the SDK is being used in.
 */
export declare function getRuntime(): Runtime;
export interface RuntimeExecutor<T> {
    node(): T;
    browser(): T;
}
export declare function executeForRuntime<T>(runtimeExecutor: RuntimeExecutor<T>): T;
