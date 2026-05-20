import { LoggerProvider } from "../../../logger/index.js";
import { TaskResponse } from "../../../models/index.js";
import { BWellQueryResult } from "../../../results/index.js";
import { ActivityManager, GetTasksRequest } from "../../base/activity/index.js";
import { BaseManagerError } from "../../base/errors.js";
import { GraphQLManager } from "../graphql-manager/index.js";
import type { GraphQLSdk } from "../graphql-sdk/index.js";
export declare class GraphQLActivityManager extends GraphQLManager implements ActivityManager {
    #private;
    constructor(sdk: GraphQLSdk, loggerProvider?: LoggerProvider);
    getTasks(request: GetTasksRequest): Promise<BWellQueryResult<TaskResponse, BaseManagerError>>;
}
