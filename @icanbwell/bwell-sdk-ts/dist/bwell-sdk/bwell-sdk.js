var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _BWellSDK_instances, _BWellSDK_config, _BWellSDK_sdkConfig, _BWellSDK_initialized, _BWellSDK_telemetry, _BWellSDK_loggerFactory, _BWellSDK_apiProviderFactory, _BWellSDK_authStrategyFactory, _BWellSDK_loggerProvider, _BWellSDK_apiProvider, _BWellSDK_logger, _BWellSDK_configManager, _BWellSDK_tokenManager, _BWellSDK_bootstrapAuth, _BWellSDK_getApiProvider, _BWellSDK_reinitializeBaseDependencies, _BWellSDK_initLoggerProvider, _BWellSDK_initTelemetry, _BWellSDK_initApiProvider;
import { ApiProviderFactory } from "../api/api-provider-factory.js";
import { AuthStrategyFactory } from "../auth/index.js";
import { ConfigManager, SdkConfig } from "../config/index.js";
import { BWellError, } from "../errors/index.js";
import { LoggerFactory, } from "../logger/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { OpenTelemetry } from "../telemetry/index.js";
import { JWTTokenManager, loadAuthTokens, } from "../tokens/index.js";
import { isNotNullOrUndefined, parseUserFromIdToken } from "../utils/index.js";
/**
 * # b.well SDK
 *
 * The b.well SDK is the main entry point for interacting with the b.well Connected Health platform.
 *
 * Provides a comprehensive TypeScript/JavaScript interface with organized manager categories for:
 * - Health data access (conditions, medications, labs, procedures)
 * - User management (profiles, consent, identity verification)
 * - Appointment management (scheduling, viewing, canceling)
 * - Connection management (external healthcare providers)
 * - Device management (push notifications, device registration)
 * - Search operations (healthcare provider and resource discovery)
 * - Questionnaire processing (dynamic forms and responses)
 *
 * ## Basic Usage
 *
 * ```typescript
 * import { BWellSDK } from '@bwell/sdk';
 *
 * const sdk = new BWellSDK({ clientKey: "YOUR_CLIENT_KEY" });
 * await sdk.initialize();
 * await sdk.authenticate({ token: "YOUR_TOKEN" });
 *
 * // Access health data
 * const conditions = await sdk.health.getConditions();
 * const profile = await sdk.user.getProfile();
 * ```
 *
 * @see {@link HealthManager} for health data operations
 * @see {@link UserManager} for user management operations
 * @see {@link HealthSpaceManager} for appointment management
 * @see {@link ConnectionManager} for provider connections
 * @see {@link DeviceManager} for device management operations
 * @see {@link SearchManager} for search operations
 * @see {@link QuestionnaireManager} for questionnaire processing
 *
 
 * @class BWellSDK
 * @category Core
 * @title BWellSDK
 * @excerpt Main entry point for interacting with the b.well Connected Health platform
 */
export class BWellSDK {
    constructor(config) {
        _BWellSDK_instances.add(this);
        _BWellSDK_config.set(this, void 0);
        _BWellSDK_sdkConfig.set(this, void 0);
        _BWellSDK_initialized.set(this, false);
        _BWellSDK_telemetry.set(this, void 0);
        // FACTORIES
        _BWellSDK_loggerFactory.set(this, new LoggerFactory());
        _BWellSDK_apiProviderFactory.set(this, new ApiProviderFactory());
        _BWellSDK_authStrategyFactory.set(this, new AuthStrategyFactory());
        // PROVIDERS
        _BWellSDK_loggerProvider.set(this, void 0);
        _BWellSDK_apiProvider.set(this, void 0);
        _BWellSDK_logger.set(this, void 0);
        _BWellSDK_configManager.set(this, void 0);
        _BWellSDK_tokenManager.set(this, void 0);
        __classPrivateFieldSet(this, _BWellSDK_config, config, "f");
        // .data() forces this to throw the error
        __classPrivateFieldSet(this, _BWellSDK_sdkConfig, SdkConfig.initialize(__classPrivateFieldGet(this, _BWellSDK_config, "f")).data(), "f");
        __classPrivateFieldSet(this, _BWellSDK_telemetry, __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_initTelemetry).call(this), "f");
        __classPrivateFieldSet(this, _BWellSDK_loggerProvider, __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_initLoggerProvider).call(this), "f");
        __classPrivateFieldSet(this, _BWellSDK_logger, __classPrivateFieldGet(this, _BWellSDK_loggerProvider, "f").getLogger("BWellSDK"), "f");
        __classPrivateFieldSet(this, _BWellSDK_apiProvider, __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_initApiProvider).call(this), "f");
        __classPrivateFieldSet(this, _BWellSDK_configManager, new ConfigManager(__classPrivateFieldGet(this, _BWellSDK_apiProvider, "f").identity), "f");
    }
    // =============================================================================
    // CORE SDK METHODS
    // =============================================================================
    /**
     * ## Initialize SDK
     *
     * Initializes the SDK with the provided configuration. This method must be called
     * before using any other SDK functionality.
     *
     * **Prerequisites:**
     * - Valid `clientKey` must be provided in the constructor
     * - Network connectivity to b.well services
     *
     * **Post-initialization:**
     * - SDK configuration is validated and loaded
     * - Base dependencies are initialized
     * - Ready for authentication
     *
     * @returns {Promise<BWellTransactionResult<null, InvalidClientKeyError | OperationOutcomeError>>}
     *   A promise that resolves to a BWellTransactionResult with:
     *   - `null` data on success
     *   - `InvalidClientKeyError` if client credentials are invalid
     *   - `OperationOutcomeError` if server-side initialization fails
     *
     * @example
     * ```typescript
     * const sdk = new BWellSDK({
     *   clientKey: "YOUR_CLIENT_KEY",
     * });
     *
     * const initResult = await sdk.initialize();
     * if (initResult.success()) {
     *   console.log("SDK initialized successfully");
     * } else {
     *   console.error("Failed to initialize SDK:", initResult.error().message);
     * }
     * ```
     */
    initialize() {
        return __awaiter(this, void 0, void 0, function* () {
            __classPrivateFieldGet(this, _BWellSDK_logger, "f").verbose("initializing SDKConfig...");
            const sdkConfigResult = yield __classPrivateFieldGet(this, _BWellSDK_configManager, "f").initialize(__classPrivateFieldGet(this, _BWellSDK_config, "f"));
            if (sdkConfigResult.failure()) {
                return sdkConfigResult.intoFailure();
            }
            __classPrivateFieldGet(this, _BWellSDK_logger, "f").verbose("SDK Config initialized successfully");
            __classPrivateFieldSet(this, _BWellSDK_sdkConfig, sdkConfigResult.data(), "f");
            __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_reinitializeBaseDependencies).call(this);
            return BWellTransactionResult.success(null);
        });
    }
    /**
     * ## Authenticate User
     *
     * Authenticates the user with the provided credentials and prepares the SDK for
     * data access operations.
     *
     * **Prerequisites:**
     * - SDK must be initialized via `initialize()`
     * - Valid authentication credentials
     *
     * **Authentication Flow:**
     * 1. Validates credentials with authentication strategy
     * 2. Bootstraps authentication tokens
     * 3. Initializes token management
     * 4. Prepares API providers for authenticated requests
     *
     * **Supported Credential Types:**
     * - Token-based authentication
     * - OAuth credentials (depending on configuration)
     *
     * @param {Credentials} credentials - The credentials to be used for authentication
     * @returns {Promise<BWellTransactionResult<null, AuthenticationError | InvalidTokenError>>}
     *   A promise that resolves to a BWellTransactionResult with:
     *   - `null` data on success
     *   - `AuthenticationError` if authentication fails
     *   - `InvalidTokenError` if provided tokens are invalid
     *
     * @example
     * ```typescript
     * const sdk = new BWellSDK({
     *   clientKey: "YOUR_CLIENT_KEY",
     * });
     *
     * await sdk.initialize();
     *
     * const authResult = await sdk.authenticate({
     *   token: "YOUR_ACCESS_TOKEN",
     * });
     *
     * if (authResult.success()) {
     *   console.log("Authentication successful");
     *   // Now you can use all SDK functionality
     *   const profile = await sdk.user.getProfile();
     * } else {
     *   console.error("Authentication failed:", authResult.error().message);
     * }
     * ```
     */
    authenticate(credentials) {
        return __awaiter(this, void 0, void 0, function* () {
            const authStrategy = __classPrivateFieldGet(this, _BWellSDK_authStrategyFactory, "f").createAuthStrategy(__classPrivateFieldGet(this, _BWellSDK_sdkConfig, "f"), __classPrivateFieldGet(this, _BWellSDK_apiProvider, "f").identity, credentials, __classPrivateFieldGet(this, _BWellSDK_loggerProvider, "f"));
            const authenticateResults = yield authStrategy.authenticate(credentials);
            if (authenticateResults.failure()) {
                return authenticateResults.intoFailure();
            }
            const authResultsData = authenticateResults.data();
            return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_bootstrapAuth).call(this, authResultsData);
        });
    }
    /**
     * ## Set Authentication Tokens
     *
     * Sets auth tokens for a pre-authenticated user. This method performs token validation
     * and can be used in place of `authenticate()` when tokens are obtained through
     * external means.
     *
     * **Use Cases:**
     * - Integration with existing authentication systems
     * - Server-side token management
     * - Custom authentication flows
     *
     * **Token Validation:**
     * - Validates token format and structure
     * - Parses user information from ID token
     * - Initializes token refresh mechanisms
     *
     * @param {AuthTokens} authTokens - Auth tokens for pre-authenticated user containing:
     *   - `accessToken` - Access token for API requests
     *   - `idToken` - ID token containing user information
     *   - `refreshToken` - Refresh token for token renewal
     *
     * @returns {Promise<BWellTransactionResult<null, OperationOutcomeError | InvalidTokenError>>}
     *   A promise that resolves to a BWellTransactionResult with:
     *   - `null` data on success
     *   - `OperationOutcomeError` if server-side validation fails
     *   - `InvalidTokenError` if provided tokens are invalid or expired
     *
     * @example
     * ```typescript
     * const sdk = new BWellSDK({
     *   clientKey: "YOUR_CLIENT_KEY",
     * });
     *
     * await sdk.initialize();
     *
     * // Use tokens obtained from external authentication
     * const tokenResult = await sdk.setAuthTokens({
     *   accessToken: "your-access-token",
     *   idToken: "your-id-token",
     *   refreshToken: "your-refresh-token"
     * });
     *
     * if (tokenResult.success()) {
     *   console.log("Tokens set successfully");
     *   // SDK is now ready for use
     * }
     * ```
     */
    setAuthTokens(authTokens) {
        return __awaiter(this, void 0, void 0, function* () {
            const bootsrapResult = yield __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_bootstrapAuth).call(this, authTokens);
            if (bootsrapResult.failure()) {
                return bootsrapResult.intoFailure();
            }
            if (__classPrivateFieldGet(this, _BWellSDK_tokenManager, "f") === undefined) {
                // Token manager is set by #bootstrapAuth so it shouldn't ever be undefined
                // here. We can't imply that through TS though so we need to presence check
                /* istanbul ignore next */
                throw new Error("TokenManager not set");
            }
            const refreshResult = yield __classPrivateFieldGet(this, _BWellSDK_tokenManager, "f").refreshAccessToken();
            if (refreshResult.failure()) {
                return refreshResult.intoFailure();
            }
            return BWellTransactionResult.success(null);
        });
    }
    /**
     * ## Authenticate From Storage
     *
     * Authenticates the user using tokens previously stored in the configured token storage.
     * This method provides a convenient way to restore user sessions without requiring
     * manual credential input.
     *
     * **Prerequisites:**
     * - SDK must be initialized via `initialize()`
     * - `tokenStorage` must be configured in the BWell config
     * - Valid tokens must exist in the configured storage
     *
     * **Authentication Flow:**
     * 1. Loads tokens from the configured token storage
     * 2. Validates and bootstraps the loaded tokens
     * 3. Refreshes access token to ensure validity
     * 4. Prepares API providers for authenticated requests
     *
     * **Storage Integration:**
     * - Supports various storage backends (localStorage, secure storage, etc.)
     * - Handles storage errors gracefully
     * - Automatically validates token integrity
     *
     * @returns {Promise<BWellTransactionResult<null, AuthenticationError | InvalidTokenError | BWellError>>}
     *   A promise that resolves to a BWellTransactionResult with:
     *   - `null` data on success
     *   - `AuthenticationError` if authentication process fails
     *   - `InvalidTokenError` if stored tokens are invalid or expired
     *   - `BWellError` if token storage is not configured
     *
     * @example
     * ```typescript
     * const sdk = new BWellSDK({
     *   clientKey: "YOUR_CLIENT_KEY",
     *   tokenStorage: new LocalStorageTokenStorage() // or your storage implementation
     * });
     *
     * await sdk.initialize();
     *
     * // Attempt to authenticate from stored tokens
     * const authResult = await sdk.authenticateFromStorage();
     *
     * if (authResult.success()) {
     *   console.log("Authentication from storage successful");
     *   // SDK is ready for use with restored session
     *   const profile = await sdk.user.getProfile();
     * } else {
     *   console.error("Authentication from storage failed:", authResult.error().message);
     *   // Fall back to manual authentication
     *   await sdk.authenticate({ token: "USER_PROVIDED_TOKEN" });
     * }
     * ```
     */
    authenticateFromStorage() {
        return __awaiter(this, void 0, void 0, function* () {
            if (__classPrivateFieldGet(this, _BWellSDK_config, "f").tokenStorage === undefined) {
                return BWellTransactionResult.failure(new BWellError("tokenStorage not provided in config"));
            }
            __classPrivateFieldGet(this, _BWellSDK_logger, "f").debug("Loading credentials from token storage");
            const storageTokensResult = yield loadAuthTokens(__classPrivateFieldGet(this, _BWellSDK_config, "f").tokenStorage);
            if (storageTokensResult.failure()) {
                __classPrivateFieldGet(this, _BWellSDK_logger, "f").warn("Error loading credentials from token storage");
                return storageTokensResult.intoFailure();
            }
            __classPrivateFieldGet(this, _BWellSDK_logger, "f").info("Successfully loaded credentials from token storage");
            const authTokens = storageTokensResult.data();
            const bootsrapResult = yield __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_bootstrapAuth).call(this, authTokens);
            if (bootsrapResult.failure()) {
                return bootsrapResult.intoFailure();
            }
            if (__classPrivateFieldGet(this, _BWellSDK_tokenManager, "f") === undefined) {
                // Token manager is set by #bootstrapAuth so it shouldn't ever be undefined
                // here. We can't imply that through TS though so we need to presence check
                /* istanbul ignore next */
                throw new Error("TokenManager not set");
            }
            const refreshResult = yield __classPrivateFieldGet(this, _BWellSDK_tokenManager, "f").refreshAccessToken();
            if (refreshResult.failure()) {
                return refreshResult.intoFailure();
            }
            return BWellTransactionResult.success(null);
        });
    }
    /**
     * ## Create Guest Access Token
     *
     * Creates a guest access token that allows limited, anonymous access to certain
     * b.well platform features without requiring user authentication. Guest tokens
     * provide restricted access to public resources and non-sensitive operations.
     *
     * **Prerequisites:**
     * - SDK must be initialized via `initialize()`
     * - Valid client key must be configured
     * - Client must have guest access permissions enabled
     *
     * **Guest Access Capabilities:**
     * - Access to public health resources
     * - Limited questionnaire functionality
     * - Anonymous data queries (where permitted)
     * - Public provider directory access
     *
     * **Limitations:**
     * - No access to personal health records
     * - Cannot perform user-specific operations
     * - Limited to read-only operations on public data
     * - Tokens have shorter expiration times
     *
     * @returns {Promise<BWellTransactionResult<CreateGuestAccessTokenResults, BaseManagerError>>}
     *   A promise that resolves to a BWellTransactionResult with:
     *   - `CreateGuestAccessTokenResults` containing the guest access token and metadata
     *   - `BaseManagerError` if token creation fails due to client configuration or server issues
     *
     * @example
     * ```typescript
     * const sdk = new BWellSDK({
     *   clientKey: "YOUR_CLIENT_KEY",
     * });
     *
     * await sdk.initialize();
     *
     * // Create a guest access token for anonymous access
     * const guestTokenResult = await sdk.createGuestAccessToken();
     *
     * if (guestTokenResult.success()) {
     *   const guestToken = guestTokenResult.data();
     *   console.log("Guest token created:", guestToken.accessToken);
     *
     *   // Use the guest token for limited operations
     *   // Note: This doesn't automatically authenticate the SDK
     *   // You may need to use setAuthTokens() with appropriate tokens
     * } else {
     *   console.error("Failed to create guest token:", guestTokenResult.error().message);
     * }
     * ```
     */
    createGuestAccessToken() {
        return __awaiter(this, void 0, void 0, function* () {
            return __classPrivateFieldGet(this, _BWellSDK_apiProvider, "f").identity.createGuestAccessToken({
                clientKey: __classPrivateFieldGet(this, _BWellSDK_sdkConfig, "f").context.clientKey,
            });
        });
    }
    // =============================================================================
    // MANAGER ACCESSORS
    // =============================================================================
    // The following getters provide access to the various manager instances that
    // implement the SDK's functionality through a fluid API interface.
    /**
     * Financial manager for insurance coverage and financial data access.
     *
     * @see {@link FinancialManager} - Complete financial data operations and examples
     * @returns {FinancialManager} The financial manager instance
     * @category Managers
     */
    get financial() {
        return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_getApiProvider).call(this).financial;
    }
    /**
     * Health data manager for patient health records and clinical data access.
     *
     * @see {@link HealthManager} - Complete health data operations and examples
     * @returns {HealthManager} The health data manager instance
     * @category Managers
     */
    get health() {
        return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_getApiProvider).call(this).health;
    }
    /**
     * Health space manager for appointments, scheduling, and healthcare facility management.
     *
     * @see {@link HealthSpaceManager} - Complete appointment management operations and examples
     * @returns {HealthSpaceManager} The health space manager instance
     * @category Managers
     */
    get healthSpace() {
        return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_getApiProvider).call(this).healthSpace;
    }
    /**
     * User manager for profile management, consent handling, and identity verification.
     *
     * @see {@link UserManager} - Complete user management operations and examples
     * @returns {UserManager} The user manager instance
     * @category Managers
     */
    get user() {
        return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_getApiProvider).call(this).user;
    }
    /**
     * Connection manager for data source connections and OAuth management.
     *
     * @see {@link ConnectionManager} - Complete connection management operations and examples
     * @returns {ConnectionManager} The connection manager instance
     * @category Managers
     */
    get connection() {
        return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_getApiProvider).call(this).connection;
    }
    get activity() {
        return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_getApiProvider).call(this).activity;
    }
    /**
     * Device manager for push notification registration and device management.
     *
     * @see {@link DeviceManager} - Complete device management operations and examples
     * @returns {DeviceManager} The device manager instance
     * @category Managers
     */
    get device() {
        return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_getApiProvider).call(this).device;
    }
    // public get event(): EventManager {
    //   return this.#getApiProvider().event;
    // }
    /**
     * Search manager for healthcare provider and resource discovery.
     *
     * @see {@link SearchManager} - Complete search operations and examples
     * @returns {SearchManager} The search manager instance
     * @category Managers
     */
    get search() {
        return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_getApiProvider).call(this).search;
    }
    /**
     * Language manager for language and localization utilities.
     *
     * @see {@link LanguageManager} - Complete language and localization operations
     * @returns {LanguageManager} The language manager instance
     * @category Managers
     */
    get language() {
        return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_getApiProvider).call(this).language;
    }
    /**
     * Questionnaire manager for dynamic questionnaire processing and response handling.
     *
     * @experimental This manager and its methods are experimental and may change in future releases.
     * @see {@link QuestionnaireManager} - Complete questionnaire processing operations and examples
     * @returns {QuestionnaireManager} The questionnaire manager instance
     * @category Managers
     */
    get questionnaire() {
        return __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_getApiProvider).call(this).questionnaire;
    }
}
_BWellSDK_config = new WeakMap(), _BWellSDK_sdkConfig = new WeakMap(), _BWellSDK_initialized = new WeakMap(), _BWellSDK_telemetry = new WeakMap(), _BWellSDK_loggerFactory = new WeakMap(), _BWellSDK_apiProviderFactory = new WeakMap(), _BWellSDK_authStrategyFactory = new WeakMap(), _BWellSDK_loggerProvider = new WeakMap(), _BWellSDK_apiProvider = new WeakMap(), _BWellSDK_logger = new WeakMap(), _BWellSDK_configManager = new WeakMap(), _BWellSDK_tokenManager = new WeakMap(), _BWellSDK_instances = new WeakSet(), _BWellSDK_bootstrapAuth = function _BWellSDK_bootstrapAuth(identityTokens) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const user = parseUserFromIdToken(identityTokens.idToken);
            if (isNotNullOrUndefined(user)) {
                __classPrivateFieldGet(this, _BWellSDK_sdkConfig, "f").setContextUser(user);
            }
        }
        catch (e) {
            if (BWellError.isBwellError(e)) {
                return BWellTransactionResult.failure(e);
            }
            // Its difficult to get this to throw an unexpected error in tests
            /* istanbul ignore next */
            throw e;
        }
        const tokenManagerConfig = Object.assign(Object.assign({}, identityTokens), { clientKey: __classPrivateFieldGet(this, _BWellSDK_sdkConfig, "f").context.clientKey });
        const tokenManagerInit = yield JWTTokenManager.initialize(tokenManagerConfig, __classPrivateFieldGet(this, _BWellSDK_apiProvider, "f").identity, __classPrivateFieldGet(this, _BWellSDK_loggerProvider, "f"), __classPrivateFieldGet(this, _BWellSDK_config, "f").tokenStorage);
        if (tokenManagerInit.failure()) {
            return tokenManagerInit.intoFailure();
        }
        __classPrivateFieldSet(this, _BWellSDK_tokenManager, tokenManagerInit.data(), "f");
        __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_reinitializeBaseDependencies).call(this);
        __classPrivateFieldSet(this, _BWellSDK_apiProvider, __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_initApiProvider).call(this, __classPrivateFieldGet(this, _BWellSDK_tokenManager, "f")), "f");
        __classPrivateFieldSet(this, _BWellSDK_initialized, true, "f");
        return BWellTransactionResult.success(null);
    });
}, _BWellSDK_getApiProvider = function _BWellSDK_getApiProvider() {
    if (!__classPrivateFieldGet(this, _BWellSDK_initialized, "f")) {
        throw new Error("Uninitialized");
    }
    return __classPrivateFieldGet(this, _BWellSDK_apiProvider, "f");
}, _BWellSDK_reinitializeBaseDependencies = function _BWellSDK_reinitializeBaseDependencies() {
    __classPrivateFieldGet(this, _BWellSDK_logger, "f").verbose("reinitializing SDK dependencies");
    __classPrivateFieldSet(this, _BWellSDK_telemetry, __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_initTelemetry).call(this), "f");
    __classPrivateFieldSet(this, _BWellSDK_loggerProvider, __classPrivateFieldGet(this, _BWellSDK_instances, "m", _BWellSDK_initLoggerProvider).call(this), "f");
    __classPrivateFieldSet(this, _BWellSDK_logger, __classPrivateFieldGet(this, _BWellSDK_loggerProvider, "f").getLogger("BwellSDK"), "f");
}, _BWellSDK_initLoggerProvider = function _BWellSDK_initLoggerProvider() {
    return __classPrivateFieldGet(this, _BWellSDK_loggerFactory, "f").createLogProvider(__classPrivateFieldGet(this, _BWellSDK_sdkConfig, "f"), __classPrivateFieldGet(this, _BWellSDK_telemetry, "f"));
}, _BWellSDK_initTelemetry = function _BWellSDK_initTelemetry() {
    if (!__classPrivateFieldGet(this, _BWellSDK_sdkConfig, "f").telemetry.enabled) {
        return;
    }
    return new OpenTelemetry(__classPrivateFieldGet(this, _BWellSDK_sdkConfig, "f"));
}, _BWellSDK_initApiProvider = function _BWellSDK_initApiProvider(tokenManager) {
    return __classPrivateFieldGet(this, _BWellSDK_apiProviderFactory, "f").createApiProvider(__classPrivateFieldGet(this, _BWellSDK_sdkConfig, "f"), __classPrivateFieldGet(this, _BWellSDK_loggerProvider, "f"), tokenManager);
};
