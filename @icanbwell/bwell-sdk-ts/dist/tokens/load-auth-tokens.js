var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { BWellError } from "../errors/bwell-error.js";
import { InvalidTokenError } from "../errors/invalid-token-error.js";
import { BWellTransactionResult } from "../results/index.js";
import { isNullOrUndefinedOrEmptyString } from "../utils/type-utils.js";
import * as tm from "./token-manager.js";
export function loadAuthTokens(storage) {
    return __awaiter(this, void 0, void 0, function* () {
        let results;
        try {
            results = yield storage.getMany([
                tm.ACCESS_TOKEN_STORAGE_KEY,
                tm.ID_TOKEN_STORAGE_KEY,
                tm.REFRESH_TOKEN_STORAGE_KEY,
            ]);
        }
        catch (e) {
            return BWellTransactionResult.failure(new BWellError("Error loading credentials froms torage", { cause: e }));
        }
        const [accessTokenKV = [], idTokenKV = [], refreshTokenKV = []] = results;
        const [, accessToken] = accessTokenKV;
        const [, idToken] = idTokenKV;
        const [, refreshToken] = refreshTokenKV;
        if (isNullOrUndefinedOrEmptyString(accessToken) ||
            isNullOrUndefinedOrEmptyString(idToken) ||
            isNullOrUndefinedOrEmptyString(refreshToken)) {
            return BWellTransactionResult.failure(new InvalidTokenError("Credentials could not be loaded from token storage"));
        }
        return BWellTransactionResult.success({
            accessToken,
            idToken,
            refreshToken,
        });
    });
}
