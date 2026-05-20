import { CodeableConcept } from "./codeable-concept.js";
import { Period } from "./period.js";
import { Quantity } from "./quantity.js";
import { Range } from "./range.js";
/**
 * Specifies an event that may occur multiple times.
 *
 * @category Models
 * @title TimingRepeat
 * @excerpt Specifies an event that may occur multiple times.
 */
export type TimingRepeat = {
    id: string | null;
    /**
     * A duration for the length of the timing schedule.
     */
    boundsDuration: Quantity | null;
    /**
     * Start/End range of timing schedule.
     */
    boundsPeriod: Period | null;
    /**
     * Range of possible length of the timing schedule.
     */
    boundsRange: Range | null;
    /**
     * A total count of the desired number of repetitions across the duration of the entire timing specification. If countMax is present, this element indicates the lower bound of the allowed range of count values.
     */
    count: number | null;
    /**
     * If present, indicates that the count is a range - so to perform the action between [count] and [countMax] times.
     */
    countMax: number | null;
    /**
     * If one or more days of week is provided, then the action happens only on the specified day(s).
     */
    dayOfWeek: (string | null)[] | null;
    /**
     * How long this thing happens for when it happens. If durationMax is present, this element indicates the lower bound of the allowed range of the duration.
     */
    duration: number | null;
    /**
     * If present, indicates that the duration is a range - so to perform the action between [duration] and [durationMax] time length.
     */
    durationMax: number | null;
    /**
     * The units of time for the duration, in UCUM units.
     */
    durationUnit: string | null;
    /**
     * The number of times to repeat the action within the specified period. If frequencyMax is present, this element indicates the lower bound of the allowed range of the frequency.
     */
    frequency: number | null;
    /**
     * If present, indicates that the frequency is a range - so to repeat between [frequency] and [frequencyMax] times within the period or period range.
     */
    frequencyMax: number | null;
    /**
     * The number of minutes from the event. If the event code does not indicate whether the minutes is before or after the event, then the offset is assumed to be after the event.
     */
    offset: number | null;
    /**
     * Indicates the duration of time over which repetitions are to occur; e.g. to express "3 times per day", 3 would be the frequency and "1 day" would be the period. If periodMax is present, this element indicates the lower bound of the allowed range of the period length.
     */
    period: number | null;
    /**
     * If present, indicates that the period is a range from [period] to [periodMax], allowing expressing concepts such as "do this once every 3-5 days.
     */
    periodMax: number | null;
    /**
     * The units of time for the period in UCUM units.
     */
    periodUnit: string | null;
    /**
     * Specified time of day for action to take place.
     */
    timeOfDay: (string | null)[] | null;
    /**
     * An approximate time period during the day, potentially linked to an event of daily living that indicates when the action should occur.
     */
    when: (string | null)[] | null;
};
/**
 * Specifies an event that may occur multiple times.
 *
 * @category Models
 * @title Timing
 * @excerpt Specifies an event that may occur multiple times
 */
export type Timing = {
    id: string | null;
    /** Identifies specific times when the event occurs. */
    event: (string | null)[] | null;
    /**
     * A code for the timing schedule (or just text in code.text).
     * Some codes such as BID are ubiquitous, but many institutions
     * define their own additional codes. If a code is provided, the
     * code is understood to be a complete statement of whatever is
     * specified in the structured timing data, and either the code
     * or the data may be used to interpret the Timing, with the exception
     * that .repeat.bounds still applies over the code (and is not
     * contained in the code).
     */
    code: CodeableConcept | null;
    /** A set of rules that describe when the event is scheduled. */
    repeat: TimingRepeat | null;
};
