import type { EntryBundle } from "../common/index.js";
import { Appointment } from "./appointment.js";
/**
 * Bundle containing appointment search results.
 * Used for paginated appointment queries with entries.
 *
 * @category Models
 * @title AppointmentBundle
 * @excerpt Bundle containing appointment search results
 */
export type AppointmentBundle = EntryBundle<Appointment>;
