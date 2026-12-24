// Copied from astroeph-c/shared/ts: change it there.
import { AstroEphError, Call, getBackend, whole } from "./backend.js";
import {
  type Appearance,
  type Aspect,
  type Ayanamsha,
  type AyanamshaValue,
  Body,
  type CentralPoint,
  type Constellation,
  Correction,
  type Crescent,
  type CrescentOdeh,
  CrescentSession,
  type DeltaT,
  type DistanceExtreme,
  ErrorCode,
  type EventTime,
  Frame,
  type HeliacalEvent,
  type Horizontal,
  type Houses,
  type HouseSpeeds,
  type HouseSystem,
  type Ingress,
  type LatitudeEvent,
  Limb,
  type LocalLunarEclipse,
  type LocalOccultation,
  type LocalSolarEclipse,
  type LocalTransit,
  type LunarEclipse,
  type LunarEclipseView,
  type MoonPhase,
  type NamedStar,
  type Occultation,
  type Orbit,
  type PathLimits,
  type Position,
  Refraction,
  type RiseSetEvent,
  type RiseSetKind,
  SIZE,
  type Season,
  ShadowRule,
  type SolarEclipse,
  type SolarEclipseView,
  type Star,
  type State,
  type Station,
  type Transit,
  type Twilight,
  readAppearance,
  readAspect,
  readAyanamshaValue,
  readCentralPoint,
  readConstellation,
  readCrescent,
  readCrescentOdeh,
  readDeltaT,
  readDistanceExtreme,
  readEventTime,
  readHeliacalEvent,
  readHorizontal,
  readHouses,
  readHouseSpeeds,
  readIngress,
  readLatitudeEvent,
  readLocalLunarEclipse,
  readLocalOccultation,
  readLocalSolarEclipse,
  readLocalTransit,
  readLunarEclipse,
  readLunarEclipseView,
  readMoonPhase,
  readNamedStar,
  readOccultation,
  readOrbit,
  readPathLimits,
  readPosition,
  readRiseSetEvent,
  readSeason,
  readSolarEclipse,
  readSolarEclipseView,
  readState,
  readStation,
  readTime,
  readTransit,
} from "./generated.js";
import { Time } from "./time.js";

/** A place on the Earth. */
export interface Place {
  /** Degrees, north positive. */
  latitudeDeg: number;
  /** Degrees, east positive. */
  longitudeDeg: number;
  /** Metres above sea level. */
  heightM?: number;
}

/** An ayanamsha of your own. */
export type CustomAyanamsha =
  /** A mean value (degrees) at a Julian date (TT), moved by precession. */
  | { epochJd: number; valueDeg: number }
  /** (year - zeroYear) times a yearly rate. */
  | { zeroYear: number; arcsecPerYear: number }
  /** A star fixed at a sidereal longitude. */
  | { star: Star; longitudeDeg: number }
  /** A star fixed at a polar longitude (dhruvaka). */
  | { star: Star; polarLongitudeDeg: number };

export type Sidereal = Ayanamsha | CustomAyanamsha;

/** How to look; both may be left out. */
export interface View {
  /** Seen from this place instead of the Earth's centre. */
  place?: Place | undefined;
  /** Sidereal longitudes with this ayanamsha instead of tropical ones. */
  sidereal?: Sidereal | undefined;
}

/** The part of View for things that do not depend on the place. */
export type ZodiacView = Pick<View, "sidereal">;

/** How rising and setting are defined. */
export interface RiseSetOptions {
  /** Edge of the disc; upper by default. */
  limb?: Limb;
  /** Standard by default. */
  refraction?: Refraction;
  /** Apparent altitude of the horizon, degrees; 0 by default. */
  horizonAltitudeDeg?: number;
  /** hPa, for Refraction.Bennett; 1010 by default. */
  pressureHpa?: number;
  /** Celsius, for Refraction.Bennett; 10 by default. */
  temperatureC?: number;
}

/** Orbit of an asteroid or comet (ecliptic and equinox of J2000). */
export interface Elements {
  /** Epoch, Julian date (TDB). */
  epochJd: number;
  /** Perihelion distance, AU: semi-major axis times (1 - eccentricity). */
  perihelionDistanceAu: number;
  eccentricity: number;
  inclinationDeg: number;
  /** Longitude of the ascending node, degrees. */
  nodeDeg: number;
  /** Argument of the perihelion, degrees. */
  argPerihelionDeg: number;
  /** Perihelion passage, Julian date (TDB). */
  perihelionTimeJd: number;
}

/** A body by number, or any star by its catalogue data. */
export type Target = Body | Star;

// ---- Writing arguments

const time = (c: Call, t: Time): number => c.floats([t.jd1, t.jd2]);

const place = (c: Call, p: Place | undefined): number =>
  p ? c.floats([p.latitudeDeg, p.longitudeDeg, p.heightM ?? 0]) : 0;

const starValues = (s: Star): number[] => [
  s.raDeg,
  s.decDeg,
  s.epochJd,
  s.pmRaMasYr,
  s.pmDecMasYr,
  s.parallaxMas,
  s.radialVelocityKmS,
];

/** The body number and star address of a target. */
function target(c: Call, t: Target): [number, number] {
  return typeof t === "object" && t !== null
    ? [0, c.floats(starValues(t))]
    : [whole("body", t, ErrorCode.BadCode), 0];
}

function zodiac(c: Call, s: Sidereal | undefined): number {
  if (s === undefined) {
    return 0;
  }
  let kind: number;
  let values: number[] = [0, 0];
  if (typeof s === "number") {
    kind = s;
  } else if ("epochJd" in s) {
    kind = -1;
    values = [s.epochJd, s.valueDeg];
  } else if ("zeroYear" in s) {
    kind = -2;
    values = [s.zeroYear, s.arcsecPerYear];
  } else if ("longitudeDeg" in s) {
    kind = -3;
    values = [0, s.longitudeDeg, ...starValues(s.star)];
  } else {
    kind = -4;
    values = [0, s.polarLongitudeDeg, ...starValues(s.star)];
  }
  const address = c.floats([0, ...values, ...Array<number>(9 - values.length).fill(0)]);
  c.setCode(address, "ayanamsha", kind);
  return address;
}

function riseSetOptions(c: Call, o: RiseSetOptions | undefined): number {
  if (!o) {
    return 0;
  }
  const address = c.floats([
    0,
    o.horizonAltitudeDeg ?? 0,
    o.pressureHpa ?? 1010,
    o.temperatureC ?? 10,
  ]);
  c.setCode(address, "refraction", o.refraction ?? Refraction.Standard);
  c.setCode(address + 4, "limb", o.limb ?? Limb.Upper);
  return address;
}

type Reader<T> = (v: DataView, at: number) => T;

function one<T>(size: number, reader: Reader<T>, run: (c: Call, out: number) => number): T {
  const c = new Call();
  const out = c.space(size);
  c.check(run(c, out));
  return c.read(out, reader);
}

function maybe<T>(
  size: number,
  reader: Reader<T>,
  run: (c: Call, out: number) => number,
): T | null {
  const c = new Call();
  const out = c.space(size);
  return c.found(run(c, out)) ? c.read(out, reader) : null;
}

function many<T>(
  size: number,
  reader: Reader<T>,
  run: (c: Call, out: number, count: number) => number,
): T[] {
  const c = new Call();
  return c.list(size, reader, (out, count) => run(c, out, count));
}

function number(run: (c: Call, out: number) => number): number {
  const c = new Call();
  const out = c.space(8);
  c.check(run(c, out));
  return c.readNumber(out);
}

function pointer(run: (c: Call, out: number) => number): number {
  const c = new Call();
  const out = c.space(8);
  c.check(run(c, out));
  return c.readPointer(out);
}

// ---- Memory of engines and small bodies that were never closed

// About what an engine without files and a small body take in memory.
const BUILT_IN_BYTES = 1_000;
const orbitBytes = (start: Time, end: Time): number => 10_000 + 30 * (end.jd1 - start.jd1);

const engines = new FinalizationRegistry((h: number) => getBackend().library.aeph_close(h));
const orbits = new FinalizationRegistry((h: number) =>
  getBackend().library.aeph_small_body_close(h),
);

function closed(what: string): AstroEphError {
  return new AstroEphError(ErrorCode.Null, `this ${what} is closed`);
}

/** An asteroid or comet followed along its orbit; from Engine.smallBody. */
export class SmallBody {
  #handle: number;

  /** @internal */
  constructor(handle: number, bytes: number) {
    this.#handle = handle;
    getBackend().took?.("smallBody", handle, bytes);
    orbits.register(this, handle, this);
  }

  /** @internal */
  get handle(): number {
    if (this.#handle === 0) {
      throw closed("small body");
    }
    return this.#handle;
  }

  /** Frees the memory now instead of at the next garbage collection. */
  close(): void {
    if (this.#handle !== 0) {
      orbits.unregister(this);
      getBackend().library.aeph_small_body_close(this.#handle);
      this.#handle = 0;
    }
  }
}

/** Most bodies asked for in one call of the library. */
const CHUNK = 400;

/** Loaded ephemeris data and everything calculated from it. */
export class Engine {
  #handle: number;

  private constructor(handle: number, bytes: number) {
    this.#handle = handle;
    getBackend().took?.("engine", handle, bytes);
    engines.register(this, handle, this);
  }

  private get handle(): number {
    if (this.#handle === 0) {
      throw closed("engine");
    }
    return this.#handle;
  }

  // ---- Data

  /** The data inside this package. */
  static loadBuiltIn(): Engine {
    return new Engine(
      pointer((c, out) => c.library.aeph_load_built_in(out)),
      BUILT_IN_BYTES,
    );
  }

  /** A data file already in memory: .aeph, or a NASA .bsp file. */
  static loadBytes(bytes: Uint8Array): Engine {
    return new Engine(
      pointer((c, out) =>
        c.backend.withBytes(bytes, (at) => c.library.aeph_load_bytes(at, bytes.length, out)),
      ),
      bytes.length,
    );
  }

  /** A data file on disk. Only in Node.js; in a browser use loadBytes. */
  static loadFile(path: string): Engine {
    needFiles();
    return new Engine(
      pointer((c, out) => c.library.aeph_load_file(c.text(path), out)),
      sizeOf(path),
    );
  }

  /** Adds another data file; where files overlap, the later one is used. */
  addBytes(bytes: Uint8Array): void {
    const c = new Call();
    c.check(
      c.backend.withBytes(bytes, (at) =>
        c.library.aeph_add_bytes(this.handle, at, bytes.length),
      ),
    );
    c.backend.took?.("engine", this.handle, bytes.length);
  }

  /** As addBytes, from disk. Only in Node.js. */
  addFile(path: string): void {
    needFiles();
    const c = new Call();
    c.check(c.library.aeph_add_file(this.handle, c.text(path)));
    c.backend.took?.("engine", this.handle, sizeOf(path));
  }

  /** Frees the memory now instead of at the next garbage collection. */
  close(): void {
    if (this.#handle !== 0) {
      engines.unregister(this);
      getBackend().library.aeph_close(this.#handle);
      this.#handle = 0;
    }
  }

  /**
   * Unpacks the data for the Sun, the Moon and the planets from `start` to
   * `end` (up to 500 years) ahead of time. Without it the first query there
   * takes some milliseconds longer. It returns when it is done: about half a
   * second for a century.
   *
   * To keep the main thread free, call it in a worker. In Node.js all engines
   * with the built-in data share what is unpacked, also between threads: an
   * engine in a worker thread can do this for the one in the main thread. An
   * engine with a data file keeps its own. In WebAssembly every worker has its
   * own memory: call it in the worker that does the calculations.
   */
  prepare(start: Time, end: Time): void {
    const c = new Call();
    c.check(c.library.aeph_prepare(this.handle, time(c, start), time(c, end)));
  }

  /**
   * First and last moment for which the data give a body and everything it is
   * given relative to; null if there is none. Seen from the Earth it needs
   * data from minutes to hours earlier, as light takes time.
   */
  coverage(body: Body): { start: Time; end: Time } | null {
    const c = new Call();
    const [start, end] = [c.space(SIZE.Time), c.space(SIZE.Time)];
    if (!c.found(c.library.aeph_coverage(this.handle, body, start, end))) {
      return null;
    }
    return { start: c.read(start, readTime), end: c.read(end, readTime) };
  }

  /** Delta T (TT - UT1) and its uncertainty. */
  deltaT(t: Time): DeltaT {
    return one(SIZE.DeltaT, readDeltaT, (c, out) =>
      c.library.aeph_get_delta_t(this.handle, time(c, t), out),
    );
  }

  /** Uses the same Delta T (seconds) at every time; null: the built-in one. */
  setFixedDeltaT(seconds: number | null): void {
    const c = new Call();
    c.check(
      seconds === null
        ? c.library.aeph_reset_delta_t(this.handle)
        : c.library.aeph_set_fixed_delta_t(this.handle, seconds),
    );
  }

  /** Adjusts historical Delta T to another tidal acceleration of the Moon. */
  setTidalAcceleration(arcsecPerCentury2: number): void {
    const c = new Call();
    c.check(c.library.aeph_set_tidal_acceleration(this.handle, arcsecPerCentury2));
  }

  // ---- Positions

  /** Where a body is in the zodiac, and how it moves. */
  position(body: Body, t: Time, view: View = {}): Position {
    return one(SIZE.Position, readPosition, (c, out) =>
      c.library.aeph_get_position(
        this.handle,
        body,
        time(c, t),
        place(c, view.place),
        zodiac(c, view.sidereal),
        out,
      ),
    );
  }

  /** Several bodies at once, e.g. a whole chart: faster than one by one. */
  positions(bodies: readonly Body[], t: Time, view: View = {}): Position[] {
    const found: Position[] = [];
    for (let i = 0; i < bodies.length; i += CHUNK) {
      const some = bodies.slice(i, i + CHUNK);
      const c = new Call();
      const out = c.space(some.length * SIZE.Position);
      c.check(
        c.library.aeph_positions(
          this.handle,
          c.bodies(some),
          some.length,
          time(c, t),
          place(c, view.place),
          zodiac(c, view.sidereal),
          out,
        ),
      );
      some.forEach((_, k) => found.push(c.read(out + k * SIZE.Position, readPosition)));
    }
    return found;
  }

  /** Position and velocity in space, seen from another body or a place. */
  observe(
    body: Body,
    t: Time,
    options: { from?: Body | Place; correction?: Correction; frame?: Frame } = {},
  ): State {
    const from = options.from ?? Body.Earth;
    const correction = options.correction ?? Correction.Apparent;
    const frame = options.frame ?? Frame.TrueEclipticOfDate;
    return one(SIZE.State, readState, (c, out) =>
      typeof from === "number"
        ? c.library.aeph_observe(this.handle, body, from, time(c, t), correction, frame, out)
        : c.library.aeph_observe_at(
            this.handle,
            body,
            place(c, from),
            time(c, t),
            correction,
            frame,
            out,
          ),
    );
  }

  /** Longitude seen from the Sun, degrees. */
  heliocentricLongitude(body: Body, t: Time, view: ZodiacView = {}): number {
    return number((c, out) =>
      c.library.aeph_heliocentric_longitude(
        this.handle,
        body,
        time(c, t),
        zodiac(c, view.sidereal),
        out,
      ),
    );
  }

  /** Phase, brightness and size of the Moon or a planet. */
  appearance(body: Body, t: Time): Appearance {
    return one(SIZE.Appearance, readAppearance, (c, out) =>
      c.library.aeph_get_appearance(this.handle, body, time(c, t), out),
    );
  }

  /** The constellation a body is in; a place matters only for the Moon. */
  constellation(body: Body, t: Time, at?: Place): Constellation {
    return one(SIZE.Constellation, readConstellation, (c, out) =>
      c.library.aeph_get_constellation(this.handle, body, time(c, t), at ? place(c, at) : 0, out),
    );
  }

  /** The orbit of a body at this moment. */
  orbit(body: Body, t: Time, frame: Frame = Frame.EclipticJ2000): Orbit {
    return one(SIZE.Orbit, readOrbit, (c, out) =>
      c.library.aeph_get_orbit(this.handle, body, time(c, t), frame, out),
    );
  }

  /** Altitude and azimuth of a body or star. */
  altitudeAzimuth(what: Target, from: Place, t: Time): Horizontal {
    return one(SIZE.Horizontal, readHorizontal, (c, out) =>
      c.library.aeph_altitude_azimuth(
        this.handle,
        ...target(c, what),
        place(c, from),
        time(c, t),
        out,
      ),
    );
  }

  /** Apparent place of a star. */
  starPosition(star: Star, t: Time, view: View = {}): Position {
    return one(SIZE.Position, readPosition, (c, out) =>
      c.library.aeph_star_position(
        this.handle,
        c.floats(starValues(star)),
        time(c, t),
        place(c, view.place),
        zodiac(c, view.sidereal),
        out,
      ),
    );
  }

  /** Follows an asteroid or comet from its published orbit. */
  smallBody(elements: Elements, start: Time, end: Time): SmallBody {
    return new SmallBody(
      pointer((c, out) =>
        c.library.aeph_small_body_open(
          this.handle,
          c.floats([
            elements.epochJd,
            elements.perihelionDistanceAu,
            elements.eccentricity,
            elements.inclinationDeg,
            elements.nodeDeg,
            elements.argPerihelionDeg,
            elements.perihelionTimeJd,
          ]),
          time(c, start),
          time(c, end),
          out,
        ),
      ),
      orbitBytes(start, end),
    );
  }

  /** Apparent position of an asteroid or comet. */
  smallBodyPosition(body: SmallBody, t: Time, view: View = {}): Position {
    return one(SIZE.Position, readPosition, (c, out) =>
      c.library.aeph_small_body_position(
        this.handle,
        body.handle,
        time(c, t),
        place(c, view.place),
        zodiac(c, view.sidereal),
        out,
      ),
    );
  }

  // ---- Houses and local time

  /** House cusps and angles. Some systems do not exist near the poles. */
  houses(at: Place, t: Time, system: HouseSystem, view: ZodiacView = {}): Houses {
    return one(SIZE.Houses, readHouses, (c, out) =>
      c.library.aeph_get_houses(
        this.handle,
        place(c, at),
        time(c, t),
        system,
        zodiac(c, view.sidereal),
        out,
      ),
    );
  }

  /** How fast the cusps and angles move. */
  houseSpeeds(at: Place, t: Time, system: HouseSystem, view: ZodiacView = {}): HouseSpeeds {
    return one(SIZE.HouseSpeeds, readHouseSpeeds, (c, out) =>
      c.library.aeph_get_house_speeds(
        this.handle,
        place(c, at),
        time(c, t),
        system,
        zodiac(c, view.sidereal),
        out,
      ),
    );
  }

  /** House of a body from its true place in the sky: 4.5 is the middle of house 4. */
  housePosition(body: Body, at: Place, t: Time, system: HouseSystem): number {
    return number((c, out) =>
      c.library.aeph_house_position(this.handle, body, place(c, at), time(c, t), system, out),
    );
  }

  /** Gauquelin sector of a body, from 1 to below 37. */
  gauquelinSector(body: Body, at: Place, t: Time): number {
    return number((c, out) =>
      c.library.aeph_gauquelin_sector(this.handle, body, place(c, at), time(c, t), out),
    );
  }

  /** Local apparent sidereal time, degrees. */
  siderealTime(t: Time, longitudeDeg: number): number {
    return number((c, out) =>
      c.library.aeph_sidereal_time(this.handle, time(c, t), longitudeDeg, out),
    );
  }

  /** Sundial time minus mean solar time, seconds. */
  equationOfTime(t: Time): number {
    return number((c, out) => c.library.aeph_equation_of_time(this.handle, time(c, t), out));
  }

  // ---- Events

  /** Times when a body enters a new sign (or another equal division). */
  ingresses(
    body: Body,
    start: Time,
    end: Time,
    options: ZodiacView & { divisionDeg?: number } = {},
  ): Ingress[] {
    return many(SIZE.Ingress, readIngress, (c, out, count) =>
      c.library.aeph_ingresses(
        this.handle,
        body,
        options.divisionDeg ?? 30,
        time(c, start),
        time(c, end),
        zodiac(c, options.sidereal),
        out,
        count,
      ),
    );
  }

  /** Times when a body is at a longitude, e.g. returns to its birth place. */
  longitudeCrossings(
    body: Body,
    longitudeDeg: number,
    start: Time,
    end: Time,
    view: ZodiacView = {},
  ): EventTime[] {
    return many(SIZE.EventTime, readEventTime, (c, out, count) =>
      c.library.aeph_longitude_crossings(
        this.handle,
        body,
        longitudeDeg,
        time(c, start),
        time(c, end),
        zodiac(c, view.sidereal),
        out,
        count,
      ),
    );
  }

  /** The same for longitudes seen from the Sun. */
  heliocentricCrossings(
    body: Body,
    longitudeDeg: number,
    start: Time,
    end: Time,
    view: ZodiacView = {},
  ): EventTime[] {
    return many(SIZE.EventTime, readEventTime, (c, out, count) =>
      c.library.aeph_heliocentric_crossings(
        this.handle,
        body,
        longitudeDeg,
        time(c, start),
        time(c, end),
        zodiac(c, view.sidereal),
        out,
        count,
      ),
    );
  }

  /**
   * Times when `a` is exactly `angleDeg` ahead of `b`. For an aspect on
   * either side, also search 360 minus the angle; for several bodies or angles
   * `allAspects` is much faster.
   */
  aspects(a: Body, b: Body, angleDeg: number, start: Time, end: Time): EventTime[] {
    return many(SIZE.EventTime, readEventTime, (c, out, count) =>
      c.library.aeph_aspects(
        this.handle,
        a,
        b,
        angleDeg,
        time(c, start),
        time(c, end),
        out,
        count,
      ),
    );
  }

  /**
   * Every aspect between any two of `bodies`, in time order: when their
   * longitudes are one of `anglesDeg` (0 to 180) apart, whichever is ahead.
   */
  allAspects(
    bodies: readonly Body[],
    anglesDeg: readonly number[],
    start: Time,
    end: Time,
  ): Aspect[] {
    return many(SIZE.Aspect, readAspect, (c, out, count) =>
      c.library.aeph_all_aspects(
        this.handle,
        c.bodies(bodies),
        bodies.length,
        c.floats(anglesDeg),
        anglesDeg.length,
        time(c, start),
        time(c, end),
        out,
        count,
      ),
    );
  }

  /** New, quarter and full Moons. */
  moonPhases(start: Time, end: Time): MoonPhase[] {
    return many(SIZE.MoonPhase, readMoonPhase, (c, out, count) =>
      c.library.aeph_moon_phases(this.handle, time(c, start), time(c, end), out, count),
    );
  }

  /** Equinoxes and solstices. */
  seasons(start: Time, end: Time): Season[] {
    return many(SIZE.Season, readSeason, (c, out, count) =>
      c.library.aeph_seasons(this.handle, time(c, start), time(c, end), out, count),
    );
  }

  /** Times when a planet turns retrograde or direct. */
  stations(body: Body, start: Time, end: Time, view: ZodiacView = {}): Station[] {
    return many(SIZE.Station, readStation, (c, out, count) =>
      c.library.aeph_stations(
        this.handle,
        body,
        time(c, start),
        time(c, end),
        zodiac(c, view.sidereal),
        out,
        count,
      ),
    );
  }

  /** Closest and farthest points, e.g. the Moon from the Earth. */
  closestAndFarthest(body: Body, center: Body, start: Time, end: Time): DistanceExtreme[] {
    return many(SIZE.DistanceExtreme, readDistanceExtreme, (c, out, count) =>
      c.library.aeph_closest_and_farthest(
        this.handle,
        body,
        center,
        time(c, start),
        time(c, end),
        out,
        count,
      ),
    );
  }

  /** Times when a body crosses the ecliptic. */
  nodeCrossings(body: Body, start: Time, end: Time): LatitudeEvent[] {
    return many(SIZE.LatitudeEvent, readLatitudeEvent, (c, out, count) =>
      c.library.aeph_node_crossings(this.handle, body, time(c, start), time(c, end), out, count),
    );
  }

  /** Greatest northern and southern latitudes of a body. */
  latitudeExtremes(body: Body, start: Time, end: Time): LatitudeEvent[] {
    return many(SIZE.LatitudeEvent, readLatitudeEvent, (c, out, count) =>
      c.library.aeph_latitude_extremes(
        this.handle,
        body,
        time(c, start),
        time(c, end),
        out,
        count,
      ),
    );
  }

  // ---- Rising and setting

  /** The next rising, setting or transit; null if there is none. */
  nextRiseSet(
    body: Body,
    at: Place,
    after: Time,
    kind: RiseSetKind,
    options?: RiseSetOptions,
  ): RiseSetEvent | null {
    return maybe(SIZE.RiseSetEvent, readRiseSetEvent, (c, out) =>
      c.library.aeph_next_rise_set(
        this.handle,
        body,
        place(c, at),
        time(c, after),
        kind,
        riseSetOptions(c, options),
        out,
      ),
    );
  }

  /** All risings, settings and transits of a body or star in a period. */
  riseSet(
    what: Target,
    at: Place,
    start: Time,
    end: Time,
    options?: RiseSetOptions,
  ): RiseSetEvent[] {
    return many(SIZE.RiseSetEvent, readRiseSetEvent, (c, out, count) =>
      c.library.aeph_rise_set(
        this.handle,
        ...target(c, what),
        place(c, at),
        time(c, start),
        time(c, end),
        riseSetOptions(c, options),
        out,
        count,
      ),
    );
  }

  // ---- Eclipses, occultations and transits

  /** Solar eclipses anywhere on Earth. */
  solarEclipses(start: Time, end: Time): SolarEclipse[] {
    return many(SIZE.SolarEclipse, readSolarEclipse, (c, out, count) =>
      c.library.aeph_solar_eclipses(this.handle, time(c, start), time(c, end), out, count),
    );
  }

  /**
   * Solar eclipses with their maximum at the place between `start` and `end`;
   * the Sun may be below the horizon.
   */
  solarEclipsesAt(at: Place, start: Time, end: Time): LocalSolarEclipse[] {
    return many(SIZE.LocalSolarEclipse, readLocalSolarEclipse, (c, out, count) =>
      c.library.aeph_solar_eclipses_at(
        this.handle,
        place(c, at),
        time(c, start),
        time(c, end),
        out,
        count,
      ),
    );
  }

  /** How much of the Sun is covered at a place and moment. */
  solarEclipseView(at: Place, t: Time): SolarEclipseView {
    return one(SIZE.SolarEclipseView, readSolarEclipseView, (c, out) =>
      c.library.aeph_get_solar_eclipse_view(this.handle, place(c, at), time(c, t), out),
    );
  }

  /** Where the middle of the Moon's shadow is; null if it misses the Earth. */
  solarEclipseCenter(t: Time): CentralPoint | null {
    return maybe(SIZE.CentralPoint, readCentralPoint, (c, out) =>
      c.library.aeph_solar_eclipse_center(this.handle, time(c, t), out),
    );
  }

  /** The edges of the path of totality (or of the annular eclipse) at a moment; null outside. */
  solarEclipseLimits(t: Time): PathLimits | null {
    return maybe(SIZE.PathLimits, readPathLimits, (c, out) =>
      c.library.aeph_solar_eclipse_limits(this.handle, time(c, t), out),
    );
  }

  /** Lunar eclipses. */
  lunarEclipses(start: Time, end: Time, shadow: ShadowRule = ShadowRule.Danjon): LunarEclipse[] {
    return many(SIZE.LunarEclipse, readLunarEclipse, (c, out, count) =>
      c.library.aeph_lunar_eclipses(
        this.handle,
        time(c, start),
        time(c, end),
        shadow,
        out,
        count,
      ),
    );
  }

  /** Lunar eclipses with what a place sees; check isVisible. */
  lunarEclipsesAt(
    at: Place,
    start: Time,
    end: Time,
    shadow: ShadowRule = ShadowRule.Danjon,
  ): LocalLunarEclipse[] {
    return many(SIZE.LocalLunarEclipse, readLocalLunarEclipse, (c, out, count) =>
      c.library.aeph_lunar_eclipses_at(
        this.handle,
        place(c, at),
        time(c, start),
        time(c, end),
        shadow,
        out,
        count,
      ),
    );
  }

  /** How deep the Moon is in the Earth's shadow at a moment. */
  lunarEclipseView(t: Time, shadow: ShadowRule = ShadowRule.Danjon): LunarEclipseView {
    return one(SIZE.LunarEclipseView, readLunarEclipseView, (c, out) =>
      c.library.aeph_get_lunar_eclipse_view(this.handle, time(c, t), shadow, out),
    );
  }

  /** Times when the Moon covers a planet or star somewhere on Earth. */
  occultations(what: Target, start: Time, end: Time): Occultation[] {
    return many(SIZE.Occultation, readOccultation, (c, out, count) =>
      c.library.aeph_occultations(
        this.handle,
        ...target(c, what),
        time(c, start),
        time(c, end),
        out,
        count,
      ),
    );
  }

  /** Times when the Moon covers a planet or star at a place. */
  occultationsAt(what: Target, at: Place, start: Time, end: Time): LocalOccultation[] {
    return many(SIZE.LocalOccultation, readLocalOccultation, (c, out, count) =>
      c.library.aeph_occultations_at(
        this.handle,
        ...target(c, what),
        place(c, at),
        time(c, start),
        time(c, end),
        out,
        count,
      ),
    );
  }

  /** Transits of Mercury or Venus across the Sun, seen from the Earth's centre. */
  transits(planet: Body, start: Time, end: Time): Transit[] {
    return many(SIZE.Transit, readTransit, (c, out, count) =>
      c.library.aeph_transits(this.handle, planet, time(c, start), time(c, end), out, count),
    );
  }

  /** Transits of Mercury or Venus across the Sun, seen from a place. */
  transitsAt(planet: Body, at: Place, start: Time, end: Time): LocalTransit[] {
    return many(SIZE.LocalTransit, readLocalTransit, (c, out, count) =>
      c.library.aeph_transits_at(
        this.handle,
        planet,
        place(c, at),
        time(c, start),
        time(c, end),
        out,
        count,
      ),
    );
  }

  // ---- First and last visibility

  /**
   * First and last visibility of a planet or star. `arcusVisionisDeg` is how
   * far below the horizon the Sun must be; Mercury to Saturn have a default.
   */
  heliacalEvents(
    what: Target,
    at: Place,
    start: Time,
    end: Time,
    arcusVisionisDeg = 0,
  ): HeliacalEvent[] {
    return many(SIZE.HeliacalEvent, readHeliacalEvent, (c, out, count) =>
      c.library.aeph_heliacal_events(
        this.handle,
        ...target(c, what),
        place(c, at),
        time(c, start),
        time(c, end),
        arcusVisionisDeg,
        out,
        count,
      ),
    );
  }

  /** Can the thin Moon be seen at the next sunset? Yallop's method. */
  crescent(
    at: Place,
    start: Time,
    session: CrescentSession = CrescentSession.Evening,
  ): Crescent | null {
    return maybe(SIZE.Crescent, readCrescent, (c, out) =>
      c.library.aeph_get_crescent(this.handle, place(c, at), time(c, start), session, out),
    );
  }

  /** The same by Odeh's method. */
  crescentOdeh(
    at: Place,
    start: Time,
    session: CrescentSession = CrescentSession.Evening,
  ): CrescentOdeh | null {
    return maybe(SIZE.CrescentOdeh, readCrescentOdeh, (c, out) =>
      c.library.aeph_get_crescent_odeh(this.handle, place(c, at), time(c, start), session, out),
    );
  }
}

function needFiles(): void {
  if (!getBackend().fileSize) {
    throw new AstroEphError(ErrorCode.Io, "no file access here: use loadBytes or addBytes");
  }
}

const sizeOf = (path: string): number => getBackend().fileSize?.(path) ?? 0;

// ---- Functions that need no data

/** The value of an ayanamsha. */
export function ayanamsha(sidereal: Sidereal, t: Time): AyanamshaValue {
  return one(SIZE.AyanamshaValue, readAyanamshaValue, (c, out) =>
    c.library.aeph_get_ayanamsha(zodiac(c, sidereal), time(c, t), out),
  );
}

/** The house a longitude is in: 4.5 is the middle of house 4. */
export function houseOf(houses: Houses, longitudeDeg: number): number {
  return number((c, out) =>
    c.library.aeph_house_of(
      c.floats([
        ...houses.cuspsDeg,
        houses.ascendantDeg,
        houses.mcDeg,
        houses.armcDeg,
        houses.vertexDeg,
        houses.eastPointDeg,
        houses.obliquityDeg,
      ]),
      longitudeDeg,
      out,
    ),
  );
}

/** RiseSetOptions for the begin and end of twilight. */
export function twilight(kind: Twilight): Required<RiseSetOptions> {
  return one(
    SIZE.RiseSetOptions,
    (v, at) => ({
      refraction: v.getInt32(at, true) as Refraction,
      limb: v.getInt32(at + 4, true) as Limb,
      horizonAltitudeDeg: v.getFloat64(at + 8, true),
      pressureHpa: v.getFloat64(at + 16, true),
      temperatureC: v.getFloat64(at + 24, true),
    }),
    (c, out) => c.library.aeph_twilight_options(kind, out),
  );
}

/** A built-in star by name, "alpha Vir", "61 Cyg" or "HD 116658"; null if unknown. */
export function findStar(name: string): NamedStar | null {
  return maybe(SIZE.NamedStar, readNamedStar, (c, out) =>
    c.library.aeph_find_star(c.text(name), out),
  );
}

/** The constellation at a right ascension and declination of J2000 (ICRS). */
export function findConstellation(
  rightAscensionDeg: number,
  declinationDeg: number,
): Constellation {
  return one(SIZE.Constellation, readConstellation, (c, out) =>
    c.library.aeph_find_constellation(rightAscensionDeg, declinationDeg, out),
  );
}

/** All built-in stars. */
export function namedStars(): NamedStar[] {
  return Array.from({ length: new Call().library.aeph_star_count() }, (_, i) =>
    one(SIZE.NamedStar, readNamedStar, (c, out) => c.library.aeph_star_at(i, out)),
  );
}

function name(run: (c: Call, buffer: number, capacity: number) => number): string {
  const c = new Call();
  const buffer = c.space(128);
  c.check(run(c, buffer, 128));
  return c.readText(buffer, 128);
}

function code(run: (c: Call, out: number) => number): number {
  const c = new Call();
  const out = c.space(8);
  c.check(run(c, out));
  return c.readInt(out);
}

/** English name of a body. */
export function bodyName(body: Body): string {
  return name((c, b, n) => c.library.aeph_body_name(body, b, n));
}

/** The body with this English name. */
export function bodyFromName(text: string): Body {
  return code((c, out) => c.library.aeph_body_from_name(c.text(text), out));
}

/** English name of a house system. */
export function houseSystemName(system: HouseSystem): string {
  return name((c, b, n) => c.library.aeph_house_system_name(system, b, n));
}

/** The house system with this English name. */
export function houseSystemFromName(text: string): HouseSystem {
  return code((c, out) => c.library.aeph_house_system_from_name(c.text(text), out)) as HouseSystem;
}

/** English name of an ayanamsha. */
export function ayanamshaName(which: Ayanamsha): string {
  return name((c, b, n) => c.library.aeph_ayanamsha_name(which, b, n));
}

/** The ayanamsha with this English name. */
export function ayanamshaFromName(text: string): Ayanamsha {
  return code((c, out) => c.library.aeph_ayanamsha_from_name(c.text(text), out)) as Ayanamsha;
}

/** Version of the calculation library. */
export function version(): string {
  return name((c, b, n) => c.library.aeph_version(b, n));
}
