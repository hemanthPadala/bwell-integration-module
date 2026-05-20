import { TaskResponse } from "../../../models/index.js";
import { BWellQueryResult } from "../../../results/index.js";
import { BaseManagerError } from "../errors.js";
import { GetTasksRequest } from "./get-tasks-request.js";
/**
 * Activity Manager for managing tasks and activities.
 * Provides methods for retrieving and managing Task resources.
 * @title ActivityManager
 * @excerpt Activity Manager for managing tasks and activities
 * @category Managers
 */
export interface ActivityManager {
    /**
     * Retrieves a list of Task resources.
     *
     * By default, system tasks are excluded from results; this behavior
     * is overridden if a performer filter is explicitly provided in the
     * GetTasksRequest.
     *
     * @param {GetTasksRequest} request The request object containing parameters for retrieving tasks.
     * @returns {Promise<BWellQueryResult<TaskResponse, BaseManagerError>>} A promise resolving to an object representing the list of Task resources retrieved.
     * @example
     * ```typescript
     * const tasks = await sdk.activity.getTasks();
     * ```
     */
    getTasks(request: GetTasksRequest): Promise<BWellQueryResult<TaskResponse, BaseManagerError>>;
}
