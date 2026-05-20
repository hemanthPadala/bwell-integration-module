import type { BaseManagerError } from "../api/base/errors.js";
import type { InvalidCredentialsTypeError } from "../errors/index.js";
import type { AuthTokens } from "../models/identity/auth-tokens.js";
import type { BWellTransactionResult } from "../results/index.js";
import type { Credentials } from "./credentials.js";
export type AuthenticateErrors = InvalidCredentialsTypeError | BaseManagerError;
export interface AuthStrategy {
    authenticate(credentials: Credentials): Promise<BWellTransactionResult<AuthTokens, AuthenticateErrors>>;
}
