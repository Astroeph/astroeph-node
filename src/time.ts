// Copied from astroeph-c/shared/ts: change it there.
import { Call } from "./backend.js";
import {
  Calendar,
  type DateTime,
  SIZE,
  TimeScale,
  readDateTime,
  readTime,
} from "./generated.js";

/**
 * A date and clock time to read from; what is left out is 0 (or 1). Only the
 * second may have a fraction.
 */
export interface DateInput {
  /** Year; 0 is 1 BC. */
  year: number;
  /** 1-12. */
  month?: number;
  /** 1-31. */
  day?: number;
  hour?: number;
  minute?: number;
  second?: number;
}

type Parts = [number, number, number, number, number, number];

function parts(d: DateInput): Parts {
  return [d.year, d.month ?? 1, d.day ?? 1, d.hour ?? 0, d.minute ?? 0, d.second ?? 0];
}

function make(fill: (c: Call, out: number) => number): Time {
  const c = new Call();
  const out = c.space(SIZE.Time);
  c.check(fill(c, out));
  return c.read(out, readTime);
}

/** A moment. It never changes; methods return new ones. */
export class Time {
  /** Julian date of a midnight, Terrestrial Time. */
  readonly jd1: number;
  /** Fraction of the day to add, Terrestrial Time. */
  readonly jd2: number;

  constructor(jd1: number, jd2: number) {
    this.jd1 = jd1;
    this.jd2 = jd2;
  }

  /** From a UTC date and time (Gregorian calendar, from 1961). */
  static fromUtc(date: DateInput): Time {
    return make((c, out) => c.library.aeph_time_from_utc(...parts(date), out));
  }

  /**
   * From a date (Gregorian calendar) and a local clock that is
   * `utcOffsetHours` ahead of UTC: 5.75 for Nepal, -5 for New York in winter.
   * Daylight saving time must be in the offset. Works for any year, so use it
   * for birth times; but dates before 15 October 1582 are usually written in
   * the Julian calendar: use fromCalendar for them.
   */
  static fromLocal(date: DateInput, utcOffsetHours: number): Time {
    return make((c, out) => c.library.aeph_time_from_local(...parts(date), utcOffsetHours, out));
  }

  /** From a date in another time scale or calendar, e.g. long ago. */
  static fromCalendar(
    date: DateInput,
    scale: TimeScale = TimeScale.Ut1,
    calendar: Calendar = Calendar.Standard,
  ): Time {
    return make((c, out) =>
      c.library.aeph_time_from_calendar(scale, ...parts(date), calendar, out),
    );
  }

  /** From a Julian date; `fraction` is added, for full precision. */
  static fromJd(jd: number, scale: TimeScale = TimeScale.Ut1, fraction = 0): Time {
    return make((c, out) => c.library.aeph_time_from_jd(scale, jd, fraction, out));
  }

  /** From a JavaScript Date. */
  static fromDate(date: Date): Time {
    return Time.fromLocal(
      {
        year: date.getUTCFullYear(),
        month: date.getUTCMonth() + 1,
        day: date.getUTCDate(),
        hour: date.getUTCHours(),
        minute: date.getUTCMinutes(),
        second: date.getUTCSeconds() + date.getUTCMilliseconds() / 1000,
      },
      0,
    );
  }

  /** Now, from the system clock. */
  static now(): Time {
    return Time.fromDate(new Date());
  }

  /** The UTC date and time (Gregorian calendar, from 1961). */
  toUtc(): DateTime {
    return this.dateTime((c, t, out) => c.library.aeph_time_to_utc(t, out));
  }

  /**
   * The date (Gregorian calendar, in every year) and time on a clock
   * `utcOffsetHours` ahead of UTC.
   */
  toLocal(utcOffsetHours: number): DateTime {
    return this.dateTime((c, t, out) => c.library.aeph_time_to_local(t, utcOffsetHours, out));
  }

  /** The date in another time scale or calendar: the reverse of fromCalendar. */
  toCalendar(
    scale: TimeScale = TimeScale.Ut1,
    calendar: Calendar = Calendar.Standard,
  ): DateTime {
    return this.dateTime((c, t, out) => c.library.aeph_time_to_calendar(t, scale, calendar, out));
  }

  private dateTime(run: (c: Call, time: number, out: number) => number): DateTime {
    const c = new Call();
    const out = c.space(SIZE.DateTime);
    c.check(run(c, c.floats([this.jd1, this.jd2]), out));
    return c.read(out, readDateTime);
  }

  /** As a JavaScript Date, to the millisecond. */
  toDate(): Date {
    const d = this.toLocal(0);
    const date = new Date(0);
    date.setUTCFullYear(d.year, d.month - 1, d.day);
    date.setUTCHours(d.hour, d.minute, 0, Math.round(d.second * 1000));
    return date;
  }

  /** Julian date in a time scale. */
  toJd(scale: TimeScale = TimeScale.Ut1): number {
    const c = new Call();
    const [a, b] = [c.space(8), c.space(8)];
    c.check(c.library.aeph_time_to_jd(c.floats([this.jd1, this.jd2]), scale, a, b));
    return c.readNumber(a) + c.readNumber(b);
  }

  addSeconds(seconds: number): Time {
    return make((c, out) =>
      c.library.aeph_time_add_seconds(c.floats([this.jd1, this.jd2]), seconds, out),
    );
  }

  addDays(days: number): Time {
    return this.addSeconds(days * 86400);
  }
}
