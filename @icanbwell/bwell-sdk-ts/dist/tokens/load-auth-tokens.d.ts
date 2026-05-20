import { BWellError } from "../errors/bwell-error.js";
import { InvalidTokenError } from "../errors/invalid-token-error.js";
import { AuthTokens } from "../models/identity/index.js";
import { BWellTransactionResult } from "../results/index.js";
import { TokenStorage } from "./token-storage.js";
export declare function loadAuthTokens(storage: TokenStorage): Promise<BWellTransactionResult<AuthTokens, InvalidTokenError | BWellError>>;
