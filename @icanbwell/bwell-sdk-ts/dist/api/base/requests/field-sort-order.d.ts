import { SortOrder } from "../../../models/index.js";
/**
 * Base sorting type used to sort by specific field type.
 * @category Inputs
 * @title FieldSortOrder
 * @excerpt Used to define field order as ascending or descending
 */
export type FieldSortOrder<T = string> = {
    field?: T;
    order?: SortOrder;
};
