import { User } from "../models/index.js";
export type Context = {
    clientKey: string;
    env: string;
    user: User | null;
};
