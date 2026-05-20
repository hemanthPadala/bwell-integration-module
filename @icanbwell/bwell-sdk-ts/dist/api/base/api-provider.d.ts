import type { LanguageManager } from "../../language/language-manager.js";
import { ActivityManager } from "./activity/index.js";
import { ConnectionManager } from "./connection/index.js";
import { DeviceManager } from "./device/index.js";
import { FinancialManager } from "./financial/index.js";
import { HealthManager } from "./health-data/index.js";
import { HealthSpaceManager } from "./health-space/index.js";
import { IdentityManager } from "./identity/identity-manager.js";
import { QuestionnaireManager } from "./questionnaire/index.js";
import { SearchManager } from "./search/search-manager.js";
import { UserManager } from "./user/index.js";
export interface ApiProvider {
    readonly health: HealthManager;
    readonly financial: FinancialManager;
    readonly healthSpace: HealthSpaceManager;
    readonly user: UserManager;
    readonly device: DeviceManager;
    readonly connection: ConnectionManager;
    readonly activity: ActivityManager;
    readonly search: SearchManager;
    readonly questionnaire: QuestionnaireManager;
    readonly language: LanguageManager;
    readonly identity: IdentityManager;
}
