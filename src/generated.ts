// Written by tools/generate.py of astroeph-c: do not edit.

import { real, whole } from "./backend.js";
import { Time } from "./time.js";

/** The number that aeph_interface() of the matching compiled library returns. */
export const INTERFACE = 1838789185;

/** Kinds of error, as in AstroEphError.code. */
export const ErrorCode = {
  /** An argument was NaN or infinite. */
  NotFinite: 1,
  /** The date or time of day does not exist. */
  InvalidDate: 2,
  /** UTC is only defined from 1961; before that use UT1. */
  UtcRange: 3,
  /** The data file is damaged or of another kind. */
  InvalidFile: 4,
  /** The NASA file uses a segment type that cannot be read. */
  Unsupported: 5,
  /** No loaded data covers this body at this time. */
  NoCoverage: 6,
  /** The calculation did not converge (damaged data). */
  NoConvergence: 7,
  /** The file could not be read. */
  Io: 8,
  /** An argument is outside its valid range. */
  OutOfRange: 9,
  /** No body, house system or ayanamsha has this name. */
  UnknownName: 10,
  /** Nothing matches: no such event in the period, no such star. */
  NotFound: 100,
  /** A required pointer was null. */
  Null: 101,
  /** A text was not valid UTF-8. */
  Utf8: 102,
  /** A number does not name a body, system, ayanamsha or option. */
  BadCode: 103,
  /** Out of memory. */
  Memory: 104,
  /** An error inside the library; please report it. */
  Panic: 105,
} as const;

export const Body = {
  /** The Sun. */
  Sun: 10,
  /** The Moon. */
  Moon: 301,
  /** Mercury. */
  Mercury: 199,
  /** Venus. */
  Venus: 299,
  /** Earth. */
  Earth: 399,
  /** Mars. */
  Mars: 499,
  /** Jupiter: its centre. 5 is the barycenter of Jupiter and its moons. */
  Jupiter: 599,
  /** Saturn: its centre. 6 is the barycenter of Saturn and its moons. */
  Saturn: 699,
  /** Uranus. */
  Uranus: 799,
  /** Neptune. */
  Neptune: 899,
  /** Pluto: its centre. 9 is the barycenter of Pluto and its moons. */
  Pluto: 999,
  /** Earth–Moon barycenter. */
  EarthMoonBarycenter: 3,
  /** Solar System barycenter, the origin of the ephemeris. */
  SolarSystemBarycenter: 0,
  /** Chiron. */
  Chiron: 20002060,
  /** Ceres. */
  Ceres: 20000001,
  /** Pallas. */
  Pallas: 20000002,
  /** Juno. */
  Juno: 20000003,
  /** Vesta. */
  Vesta: 20000004,
  /** Pholus. */
  Pholus: 20005145,
  /** Eris. */
  Eris: 20136199,
  /** Sedna. */
  Sedna: 20090377,
  /** Haumea. */
  Haumea: 20136108,
  /** Makemake. */
  Makemake: 20136472,
  /** Quaoar. */
  Quaoar: 20050000,
  /** Orcus. */
  Orcus: 20090482,
  /** Nessus. */
  Nessus: 20007066,
  /** Chariklo. */
  Chariklo: 20010199,
  /** Eros. */
  Eros: 20000433,
  /** Psyche. */
  Psyche: 20000016,
  /** Hygiea. */
  Hygiea: 20000010,
  /** Astraea. */
  Astraea: 20000005,
  /** The asteroid Lilith (1181); not the Moon's apogee of the same name. */
  AsteroidLilith: 20001181,
  /** The Moon's true (osculating) ascending node: Rahu. */
  TrueNode: 2000000001,
  /** The Moon's mean ascending node: mean Rahu. */
  MeanNode: 2000000002,
  /** The Moon's mean apogee: Lilith, the Black Moon. */
  Lilith: 2000000003,
  /**
   * The Moon's osculating apogee ("true" Lilith), which swings up to 30°
   * around the mean one.
   */
  TrueLilith: 2000000004,
  /**
   * The Moon's apogee interpolated between its actual passages, up to about 5°
   * from the mean one ("interpolated" or "natural" Lilith). Needs data for
   * about six and a half months on each side.
   */
  InterpolatedLilith: 2000000005,
  /** Hypothetical: Cupido (Hamburg School). */
  Cupido: 2000000006,
  /** Hypothetical: Hades (Hamburg School). */
  Hades: 2000000007,
  /** Hypothetical: Zeus (Hamburg School). */
  Zeus: 2000000008,
  /** Hypothetical: Kronos (Hamburg School). */
  Kronos: 2000000009,
  /** Hypothetical: Apollon (Hamburg School). */
  Apollon: 2000000010,
  /** Hypothetical: Admetos (Hamburg School). */
  Admetos: 2000000011,
  /** Hypothetical: Vulkanus (Hamburg School). */
  Vulkanus: 2000000012,
  /** Hypothetical: Poseidon (Hamburg School). */
  Poseidon: 2000000013,
  /** Hypothetical: Transpluto (Sevin 1946). */
  Transpluto: 2000000014,
} as const;
/** A number from Body, or any NAIF ID in a loaded data file. */
export type Body = number;

export const HouseSystem = {
  /** Whole-sign houses. */
  WholeSign: 1,
  /** Equal houses from the Ascendant. */
  Equal: 2,
  /** Equal houses from the MC. */
  EqualMc: 3,
  /** Equal houses with the Ascendant in the middle of house 1. */
  Vehlow: 4,
  /** Porphyry (trisected quadrants). */
  Porphyry: 5,
  /** Sripati (midpoints of Porphyry cusps). */
  Sripati: 6,
  /** Placidus (time-trisected semi-arcs of each degree). */
  Placidus: 7,
  /** Koch (birthplace system). */
  Koch: 8,
  /** Regiomontanus (equator divided). */
  Regiomontanus: 9,
  /** Campanus (prime vertical divided). */
  Campanus: 10,
  /** Alcabitius (semi-arc of the Ascendant divided). */
  Alcabitius: 11,
  /** Meridian / axial (equator projected along hour circles). */
  Meridian: 12,
  /** Morinus (equator projected along ecliptic meridians). */
  Morinus: 13,
  /** Topocentric (Polich–Page). */
  Topocentric: 14,
  /** Equal houses from 0° Aries (natural houses). */
  EqualAries: 15,
  /** Carter's poli-equatorial houses. */
  Carter: 16,
  /** Krusinski–Pisa (circle through Ascendant and zenith). */
  Krusinski: 17,
  /** Horizontal / azimuthal (horizon divided by vertical circles). */
  Horizontal: 18,
  /** APC: Ascendant parallel circle (Knegt). */
  Apc: 19,
  /** Pullen sinusoidal delta. */
  PullenSd: 20,
  /** Pullen sinusoidal ratio. */
  PullenSr: 21,
  /** Sunshine (Makransky). */
  Sunshine: 22,
} as const;
export type HouseSystem = (typeof HouseSystem)[keyof typeof HouseSystem];

export const Ayanamsha = {
  /** Lahiri. */
  Lahiri: 1,
  /** Fagan-Bradley. */
  FaganBradley: 2,
  /** Sri Yukteshwar. */
  Yukteshwar: 3,
  /** B. V. Raman. */
  Raman: 4,
  /** Krishnamurti (KP). */
  Krishnamurti: 5,
  /** True Chitra. */
  TrueChitra: 6,
  /** True Revati. */
  TrueRevati: 7,
  /** True Pushya. */
  TruePushya: 8,
  /** True Mula. */
  TrueMula: 9,
  /** Aldebaran 15 Taurus. */
  Aldebaran15Tau: 10,
  /** Galactic Centre 0 Sagittarius. */
  GalacticCenter0Sag: 11,
  /** Galactic Centre mid-Mula (Wilhelm). */
  GalacticCenterMidMula: 12,
  /** Galactic Centre 0 Capricorn (Cochrane). */
  GalacticCenter0Cap: 13,
  /** Galactic equator node 0 Sagittarius. */
  GalacticEquator0Sag: 14,
  /** Babylonian (Huber). */
  BabylonianHuber: 15,
  /** Babylonian (Britton). */
  BabylonianBritton: 16,
  /** Surya Siddhanta (libration). */
  SuryaSiddhantaLibration: 17,
  /** J2000. */
  J2000: 18,
  /** J1900. */
  J1900: 19,
  /** B1950. */
  B1950: 20,
  /** Babylonian (Kugler). */
  BabylonianKugler: 21,
  /** Lahiri (Indian Astronomical Ephemeris). */
  LahiriIae: 22,
  /** DeLuce. */
  DeLuce: 23,
  /** Surya Siddhanta (Chitra). */
  SuryaSiddhantaChitra: 24,
  /** Surya Siddhanta (Revati). */
  SuryaSiddhantaRevati: 25,
  /** Chandra Hari (AD 238). */
  ChandraHari: 26,
  /** True Sheoran. */
  TrueSheoran: 27,
  /** Hipparchus (-127). */
  Hipparchus: 28,
  /** Aryabhata (499). */
  Aryabhata: 29,
  /** Babylonian (Kugler 2). */
  BabylonianKugler2: 30,
  /** Babylonian (Kugler 3). */
  BabylonianKugler3: 31,
  /** Djwhal Khul. */
  DjwhalKhul: 32,
  /** Galactic Centre (Gil Brand). */
  GalacticCenterGilBrand: 33,
  /** Galactic equator (Fiorenza). */
  GalacticEquatorFiorenza: 34,
  /** Lahiri (1940, Panchanga Darpan). */
  Lahiri1940: 35,
  /** Lahiri (VP285). */
  LahiriVp285: 36,
  /** KP (Senthilathiban). */
  KrishnamurtiSenthilathiban: 37,
  /** Aryabhata (499, mean Sun). */
  AryabhataMeanSun: 38,
  /** Surya Siddhanta (mean Sun). */
  SuryaSiddhantaMeanSun: 39,
  /** Galactic equator mid-Mula. */
  GalacticEquatorMidMula: 40,
  /** Galactic equator 0 Sagittarius (2017 pole). */
  GalacticEquatorModern0Sag: 41,
  /** Aryabhata (522, Saka 444). */
  Aryabhata522: 42,
} as const;
export type Ayanamsha = (typeof Ayanamsha)[keyof typeof Ayanamsha];

export const TimeScale = {
  /** Terrestrial Time. */
  Tt: 0,
  /** Barycentric Dynamical Time (the JPL ephemeris time argument). */
  Tdb: 1,
  /** Universal Time UT1 (Earth rotation). */
  Ut1: 2,
} as const;
export type TimeScale = (typeof TimeScale)[keyof typeof TimeScale];

export const Calendar = {
  /**
   * Julian calendar before 1582-10-15 and Gregorian from then on, as used in
   * most historical astronomy. (Julian 1582-10-04 is followed by Gregorian
   * 1582-10-15; the dates in between do not exist.)
   */
  Standard: 0,
  /** Proleptic Gregorian calendar for all dates (ISO 8601 style). */
  Gregorian: 1,
  /** Proleptic Julian calendar for all dates. */
  Julian: 2,
} as const;
export type Calendar = (typeof Calendar)[keyof typeof Calendar];

export const DeltaTSource = {
  /**
   * Interpolated from IERS measurements (1962 to the end of the bundled
   * table).
   */
  Measured: 0,
  /** Espenak–Meeus / Morrison–Stephenson model of historical observations. */
  HistoricalModel: 1,
  /** Extrapolation beyond the last measurement. */
  Prediction: 2,
  /** A fixed value, from fixed. */
  User: 3,
} as const;
export type DeltaTSource = (typeof DeltaTSource)[keyof typeof DeltaTSource];

export const Correction = {
  /** Geometric: both bodies at the same instant. Same as state. */
  None: 0,
  /**
   * Astrometric: the target where it was when the light now arriving left it
   * (light-time correction). Matches JPL/NAIF "LT".
   */
  LightTime: 1,
  /**
   * Apparent direction: light-time plus stellar aberration due to the
   * observer's barycentric velocity (relativistic formula). Matches JPL/NAIF
   * "LT+S" to within second-order aberration terms (< 1 mas). Gravitational
   * light deflection is not applied.
   */
  LightTimeAberration: 2,
  /**
   * Apparent place: light-time, gravitational light deflection by the Sun,
   * Jupiter and Saturn, then stellar aberration. This is what an (airless)
   * telescope sees; JPL Horizons' "apparent" quantities use the same
   * corrections.
   */
  Apparent: 3,
} as const;
export type Correction = (typeof Correction)[keyof typeof Correction];

export const Frame = {
  /**
   * ICRF axes (the frame of the JPL ephemerides; for geocentric vectors, the
   * GCRS).
   */
  Icrf: 0,
  /** J2000 mean ecliptic and equinox (IAU 2006 obliquity, with frame bias). */
  EclipticJ2000: 1,
  /** Mean equator and mean equinox of date (IAU 2006 precession). */
  MeanEquatorOfDate: 2,
  /**
   * True equator and true equinox of date (IAU 2006 precession, IAU 2000A_R06
   * nutation): the frame of apparent right ascension and declination.
   */
  TrueEquatorOfDate: 3,
  /** Ecliptic of date, mean equinox of date (precession only). */
  MeanEclipticOfDate: 4,
  /**
   * Ecliptic of date, true equinox of date (precession and nutation in
   * longitude): the frame of apparent ("tropical") ecliptic longitude.
   */
  TrueEclipticOfDate: 5,
} as const;
export type Frame = (typeof Frame)[keyof typeof Frame];

export const RiseSetKind = {
  /** Rising (or start of morning twilight). */
  Rise: 0,
  /** Setting (or end of evening twilight). */
  Set: 1,
  /** Upper transit (culmination on the meridian). */
  UpperTransit: 2,
  /** Lower transit. */
  LowerTransit: 3,
} as const;
export type RiseSetKind = (typeof RiseSetKind)[keyof typeof RiseSetKind];

export const Limb = {
  /** Top edge (the usual almanac sunrise and moonrise). */
  Upper: 0,
  /** Centre of the disc (used by some Hindu almanacs). */
  Center: 1,
  /** Bottom edge. */
  Lower: 2,
} as const;
export type Limb = (typeof Limb)[keyof typeof Limb];

export const Refraction = {
  /** The almanac convention: 34 arcminutes at the horizon. */
  Standard: 0,
  /** No refraction. */
  None: 1,
  /** Bennett's formula, from the pressure and temperature given. */
  Bennett: 2,
} as const;
export type Refraction = (typeof Refraction)[keyof typeof Refraction];

export const Twilight = {
  /** Sun's centre 6° below the horizon. */
  Civil: 0,
  /** 12° below. */
  Nautical: 1,
  /** 18° below. */
  Astronomical: 2,
} as const;
export type Twilight = (typeof Twilight)[keyof typeof Twilight];

export const MoonPhaseKind = {
  /** Moon − Sun longitude = 0°. */
  New: 0,
  /** 90°. */
  FirstQuarter: 1,
  /** 180°. */
  Full: 2,
  /** 270°. */
  LastQuarter: 3,
} as const;
export type MoonPhaseKind = (typeof MoonPhaseKind)[keyof typeof MoonPhaseKind];

export const SeasonKind = {
  /** 0°: March equinox. */
  MarchEquinox: 0,
  /** 90°: June solstice. */
  JuneSolstice: 1,
  /** 180°: September equinox. */
  SeptemberEquinox: 2,
  /** 270°: December solstice. */
  DecemberSolstice: 3,
} as const;
export type SeasonKind = (typeof SeasonKind)[keyof typeof SeasonKind];

export const EclipseKind = {
  /** No eclipse at this moment. */
  None: 0,
  /** Partial. */
  Partial: 1,
  /** Total. */
  Total: 2,
  /** Annular: a ring of Sun remains (solar only). */
  Annular: 3,
  /** Total along part of the path, annular at the ends (solar only). */
  Hybrid: 4,
  /** Only the penumbra touches the Moon (lunar only). */
  Penumbral: 5,
} as const;
export type EclipseKind = (typeof EclipseKind)[keyof typeof EclipseKind];

export const ShadowRule = {
  /** Earth's radius enlarged by 1/85 (Danjon 1951). */
  Danjon: 0,
  /** Shadow radii enlarged by 1/50 (Chauvenet 1891). */
  Chauvenet: 1,
  /** No enlargement (geometric shadow). */
  None: 2,
} as const;
export type ShadowRule = (typeof ShadowRule)[keyof typeof ShadowRule];

export const HeliacalKind = {
  /** First morning visibility (heliacal rising). */
  MorningFirst: 0,
  /**
   * Last morning visibility (Mercury, Venus); acronychal rising for outer
   * planets and stars (an evening event).
   */
  MorningLast: 1,
  /**
   * First evening visibility (Mercury, Venus); cosmic setting for outer
   * planets and stars (a morning event).
   */
  EveningFirst: 2,
  /** Last evening visibility (heliacal setting). */
  EveningLast: 3,
} as const;
export type HeliacalKind = (typeof HeliacalKind)[keyof typeof HeliacalKind];

export const CrescentSession = {
  /** After sunset. */
  Evening: 0,
  /** Before sunrise. */
  Morning: 1,
} as const;
export type CrescentSession = (typeof CrescentSession)[keyof typeof CrescentSession];

export const StarCatalogue = {
  /** Fifth Fundamental Catalogue (1988, 1991): about 0.2″ today. */
  Fk5: 0,
  /**
   * L. Boss, Preliminary General Catalogue (1910), for stars the FK5 leaves
   * out: about 1″ today (a few double stars up to 4″), growing by 1″ to 2″ per
   * century. No parallax or radial velocity. Good for charts, not for
   * occultations.
   */
  Boss1910: 1,
} as const;
export type StarCatalogue = (typeof StarCatalogue)[keyof typeof StarCatalogue];

/**
 * A date (Gregorian calendar, unless another one was asked for) and clock
 * time.
 */
export interface DateTime {
  /** Seconds, 0 to below 60 (up to 61 in a leap second). */
  second: number;
  /** Year (0 = 1 BC). */
  year: number;
  /** Month, 1-12. */
  month: number;
  /** Day, 1-31. */
  day: number;
  /** Hour, 0-23. */
  hour: number;
  /** Minute, 0-59. */
  minute: number;
}

/** Delta T = TT - UT1. */
export interface DeltaT {
  /** Delta T, seconds. */
  seconds: number;
  /** Its 1-sigma uncertainty, seconds. */
  uncertaintyS: number;
  /** DeltaTSource */
  source: DeltaTSource;
}

/** A place on the Earth. */
export interface Place {
  /** Latitude, degrees, north positive. */
  latitudeDeg: number;
  /** Longitude, degrees, east positive. */
  longitudeDeg: number;
  /** Height, metres. */
  heightM: number;
}

/** The catalogue position and motion of a star. */
export interface Star {
  /** Right ascension at the epoch, degrees (ICRS). */
  raDeg: number;
  /** Declination at the epoch, degrees (ICRS). */
  decDeg: number;
  /** Epoch, Julian date (TT): 2451545.0 for J2000. */
  epochJd: number;
  /** Proper motion in right ascension times cos(declination), mas a year. */
  pmRaMasYr: number;
  /** Proper motion in declination, mas a year. */
  pmDecMasYr: number;
  /** Parallax, mas (0: unknown). */
  parallaxMas: number;
  /** Radial velocity, km/s (positive: going away). */
  radialVelocityKmS: number;
}

/** A built-in star. */
export interface NamedStar {
  /** Position and motion. */
  star: Star;
  /** V magnitude. */
  magnitude: number;
  /** Where the position comes from: StarCatalogue */
  catalogue: StarCatalogue;
  /** IAU name, zero-terminated; empty if none. */
  name: string;
  /**
   * Bayer, Flamsteed or other designation ("alpha Vir", "61 Cyg", "HD 2696"),
   * zero-terminated; empty if none.
   */
  bayer: string;
}

/** One of the 88 constellations. */
export interface Constellation {
  /** Latin name, e.g. "Ophiuchus"; UTF-8, zero-terminated. */
  name: string;
  /** The IAU's abbreviation, e.g. "Oph"; zero-terminated. */
  abbreviation: string;
}

/** Where a body is in the zodiac and how it moves. */
export interface Position {
  /**
   * Apparent ecliptic longitude, degrees, 0 to 360, in the zodiac asked for.
   */
  longitudeDeg: number;
  /** Apparent ecliptic latitude, degrees, north positive. */
  latitudeDeg: number;
  /** Distance, AU (0 for points without one, such as the nodes). */
  distanceAu: number;
  /** Change of longitude, degrees a day (negative: retrograde). */
  longitudeSpeedDegDay: number;
  /** Change of latitude, degrees a day. */
  latitudeSpeedDegDay: number;
  /** Change of distance, AU a day. */
  distanceSpeedAuDay: number;
  /** Right ascension, degrees, 0 to 360 (equator of date, any zodiac). */
  rightAscensionDeg: number;
  /** Declination, degrees, north positive. */
  declinationDeg: number;
  /** Change of right ascension, degrees a day. */
  rightAscensionSpeedDegDay: number;
  /** Change of declination, degrees a day. */
  declinationSpeedDegDay: number;
  /** True if the longitude is decreasing, else false. */
  isRetrograde: boolean;
}

/** House cusps and angles, in the zodiac asked for. */
export interface Houses {
  /** Starts of houses 1-12, degrees (the first is house 1). */
  cuspsDeg: number[];
  /** Ascendant, degrees. */
  ascendantDeg: number;
  /** Midheaven, degrees. */
  mcDeg: number;
  /** Right ascension of the meridian (sidereal time), degrees. */
  armcDeg: number;
  /** Vertex, degrees. */
  vertexDeg: number;
  /** East point (equatorial ascendant), degrees. */
  eastPointDeg: number;
  /** True obliquity of the ecliptic, degrees. */
  obliquityDeg: number;
}

/** How fast cusps and angles move, degrees a day. */
export interface HouseSpeeds {
  /** Houses 1-12 (0 for whole signs, which jump). */
  cuspsDegDay: number[];
  /** Ascendant. */
  ascendantDegDay: number;
  /** Midheaven. */
  mcDegDay: number;
  /** Sidereal time. */
  armcDegDay: number;
  /** Vertex. */
  vertexDegDay: number;
  /** East point. */
  eastPointDegDay: number;
}

/** An ayanamsha at a moment. */
export interface AyanamshaValue {
  /** From the mean equinox of date, degrees. */
  meanDeg: number;
  /** With nutation, degrees: the one subtracted from apparent longitudes. */
  trueDeg: number;
}

/** Position and velocity, with the same direction in angles. */
export interface State {
  /** Position x, y, z, km. */
  positionKm: number[];
  /** Velocity x, y, z, km/s. */
  velocityKmS: number[];
  /** Longitude, or right ascension for equator axes, degrees, 0 to 360. */
  longitudeDeg: number;
  /** Latitude, or declination for equator axes, degrees. */
  latitudeDeg: number;
  /** Distance, AU. */
  distanceAu: number;
}

/** Where a body is in the sky of a place. */
export interface Horizontal {
  /** Altitude without refraction, degrees. */
  altitudeDeg: number;
  /** Azimuth from north through east, degrees, 0 to 360. */
  azimuthDeg: number;
  /** Hour angle, degrees, -180 to 180 (negative: east of the meridian). */
  hourAngleDeg: number;
  /** Distance from the place, km. */
  distanceKm: number;
}

/** How a planet or the Moon looks. */
export interface Appearance {
  /** Angle Sun-body-Earth, degrees. */
  phaseAngleDeg: number;
  /** Lit fraction of the disc, 0 to 1. */
  illuminatedFraction: number;
  /** Angle from the Sun, degrees. */
  elongationDeg: number;
  /** Distance from the Sun, AU. */
  sunDistanceAu: number;
  /** Distance from the Earth, AU. */
  earthDistanceAu: number;
  /** V magnitude; NaN if unknown. */
  magnitude: number;
  /** Saturn's magnitude without its rings; NaN for other bodies. */
  saturnGlobeMagnitude: number;
  /** Apparent diameter, arcseconds. */
  angularDiameterArcsec: number;
}

/** When something happens. */
export interface EventTime {
  /** The moment. */
  time: Time;
  /** 1-sigma uncertainty on a civil clock, from Delta T, seconds. */
  utUncertaintyS: number;
}

/** A body entering a sign or another equal division of the zodiac. */
export interface Ingress {
  /** When. */
  at: EventTime;
  /** The division entered, from 0 (for signs: 0 = Aries, 11 = Pisces). */
  division: number;
  /** True moving forward, false moving back (retrograde). */
  isDirect: boolean;
}

/** A planet standing still before turning. */
export interface Station {
  /** When. */
  at: EventTime;
  /** Longitude then, degrees. */
  longitudeDeg: number;
  /** True if it turns retrograde, false if it turns direct. */
  isTurningRetrograde: boolean;
}

/** Two bodies at one of the angles asked for. */
export interface Aspect {
  /** When. */
  at: EventTime;
  /** The body that comes first in the list asked for. */
  first: Body;
  /** The other body. */
  second: Body;
  /** The angle between their longitudes, as asked for, degrees (0-180). */
  angleDeg: number;
}

/** A phase of the Moon. */
export interface MoonPhase {
  /** When. */
  at: EventTime;
  /** MoonPhaseKind */
  phase: MoonPhaseKind;
}

/** An equinox or solstice. */
export interface Season {
  /** When. */
  at: EventTime;
  /** SeasonKind */
  season: SeasonKind;
}

/** A closest or farthest point. */
export interface DistanceExtreme {
  /** When. */
  at: EventTime;
  /** Distance then, km. */
  distanceKm: number;
  /** True for the farthest point (apogee, aphelion), false for the closest. */
  isFarthest: boolean;
}

/** A crossing of the ecliptic, or a greatest latitude. */
export interface LatitudeEvent {
  /** When. */
  at: EventTime;
  /** Tropical longitude then, degrees. */
  longitudeDeg: number;
  /** Latitude then, degrees. */
  latitudeDeg: number;
  /** True going north, or at the northernmost point; else false. */
  isNorth: boolean;
}

/** A rising, setting or transit. */
export interface RiseSetEvent {
  /** When. */
  time: Time;
  /** Where the body is then. */
  horizontal: Horizontal;
  /** RiseSetKind */
  kind: RiseSetKind;
}

/** Begin and end of a phase of an eclipse. */
export interface EclipsePhase {
  /** Begin. */
  begin: EventTime;
  /** End. */
  end: EventTime;
}

/** A solar eclipse, for the whole Earth. */
export interface SolarEclipse {
  /** Greatest eclipse. */
  greatest: EventTime;
  /** Begin and end anywhere on Earth. */
  partial: EclipsePhase;
  /** Begin and end of the central line; null if there is none. */
  centralLine: EclipsePhase | null;
  /**
   * Distance of the shadow axis from the Earth's centre, Earth radii, positive
   * north.
   */
  gamma: number;
  /** Greatest magnitude. */
  magnitude: number;
  /** EclipseKind */
  kind: EclipseKind;
  /** Saros series. */
  saros: number;
  /** True if the shadow axis meets the Earth. */
  isCentral: boolean;
}

/** A solar eclipse seen from one place. */
export interface LocalSolarEclipse {
  /** Greatest eclipse here. */
  maximum: EventTime;
  /** First and last contact. */
  partial: EclipsePhase;
  /** Begin and end of totality or the ring; null if there is none. */
  central: EclipsePhase | null;
  /** Covered fraction of the Sun's diameter. */
  magnitude: number;
  /** Covered fraction of the Sun's disc. */
  obscuration: number;
  /** Sun's altitude at maximum, degrees (negative: below the horizon). */
  sunAltitudeDeg: number;
  /** EclipseKind, as seen here. */
  kind: EclipseKind;
  /** Saros series. */
  saros: number;
}

/** What a solar eclipse looks like from a place at one moment. */
export interface SolarEclipseView {
  /** Covered fraction of the Sun's diameter. */
  magnitude: number;
  /** Covered fraction of the Sun's disc. */
  obscuration: number;
  /** Moon's apparent diameter divided by the Sun's. */
  diameterRatio: number;
  /** Distance between the centres, degrees. */
  separationDeg: number;
  /** Sun's altitude, degrees. */
  sunAltitudeDeg: number;
  /** Sun's azimuth, degrees. */
  sunAzimuthDeg: number;
  /** EclipseKind (EclipseKind.None if the Moon is off the Sun). */
  kind: EclipseKind;
}

/** A point of the central line of a solar eclipse. */
export interface CentralPoint {
  /** Latitude, degrees. */
  latitudeDeg: number;
  /** Longitude, degrees, east positive. */
  longitudeDeg: number;
  /** Sun's altitude there, degrees. */
  sunAltitudeDeg: number;
  /** Width of the path there, km. */
  pathWidthKm: number;
  /** True where total, false where annular. */
  isTotal: boolean;
}

/** A point of the northern or southern limit of an eclipse's path. */
export interface PathLimit {
  /** Latitude, degrees. */
  latitudeDeg: number;
  /** Longitude, degrees, east positive. */
  longitudeDeg: number;
  /** Sun's altitude there, degrees. */
  sunAltitudeDeg: number;
}

/** The edges of the path of a total or annular eclipse at a moment. */
export interface PathLimits {
  /**
   * Northern limit, on the left of the shadow's motion; null if there is none.
   */
  north: PathLimit | null;
  /** Southern limit, on the right; null if there is none. */
  south: PathLimit | null;
  /** True where total, false where annular. */
  isTotal: boolean;
}

/** A lunar eclipse. */
export interface LunarEclipse {
  /** Greatest eclipse. */
  greatest: EventTime;
  /** Penumbral phase (P1, P4). */
  penumbral: EclipsePhase;
  /** Partial phase (U1, U4); null if there is none. */
  partial: EclipsePhase | null;
  /** Totality (U2, U3); null if there is none. */
  total: EclipsePhase | null;
  /** Fraction of the Moon's diameter in the umbra (negative: outside). */
  umbralMagnitude: number;
  /** The same for the penumbra. */
  penumbralMagnitude: number;
  /** EclipseKind */
  kind: EclipseKind;
  /** Saros series. */
  saros: number;
}

/** A lunar eclipse seen from one place. */
export interface LocalLunarEclipse {
  /** The eclipse; its times are the same everywhere. */
  eclipse: LunarEclipse;
  /** Moon's altitude at greatest eclipse, degrees. */
  moonAltitudeDeg: number;
  /** Moonrise during the eclipse; null if there is none. */
  moonrise: Time | null;
  /** Moonset during the eclipse; null if there is none. */
  moonset: Time | null;
  /** True if the Moon is up at some moment of the eclipse. */
  isVisible: boolean;
}

/** How deep the Moon is in the Earth's shadow at one moment. */
export interface LunarEclipseView {
  /** Fraction of the Moon's diameter in the umbra (negative: outside). */
  umbralMagnitude: number;
  /** The same for the penumbra. */
  penumbralMagnitude: number;
  /** Distance from the centre of the shadow, degrees. */
  separationDeg: number;
  /** EclipseKind */
  kind: EclipseKind;
}

/** The Moon covering a planet or star, somewhere on Earth. */
export interface Occultation {
  /** The Moon closest to the target, from the Earth's centre. */
  greatest: EventTime;
  /**
   * Distance of the line from the Earth's centre, Earth radii: positive if it
   * passes north, negative if south.
   */
  gamma: number;
}

/** Mercury or Venus in front of the Sun. */
export interface Transit {
  /** The planet closest to the centre of the Sun. */
  greatest: EventTime;
  /** From the first touch of the discs to the last (contacts I and IV). */
  exterior: EclipsePhase;
  /**
   * While the whole planet is in front of the Sun (contacts II and III); null
   * if there is none.
   */
  interior: EclipsePhase | null;
  /** Least distance between the two centres, arcseconds. */
  separationArcsec: number;
  /** The same in units of the Sun's semi-diameter. */
  separationSunRadii: number;
}

/** Mercury or Venus in front of the Sun, seen from one place. */
export interface LocalTransit {
  /** Times and distance as seen from the place. */
  transit: Transit;
  /** Sun's altitude at the first touch, degrees. */
  sunAltitudeBeginDeg: number;
  /** Sun's altitude at the middle, degrees. */
  sunAltitudeDeg: number;
  /** Sun's altitude at the last touch, degrees. */
  sunAltitudeEndDeg: number;
  /** True if the Sun is up during some of it. */
  isVisible: boolean;
}

/** The Moon covering a planet or star, seen from one place. */
export interface LocalOccultation {
  /** Middle of the event. */
  maximum: EventTime;
  /** Target disappears; null if there is none. */
  disappearance: EventTime | null;
  /** Target reappears; null if there is none. */
  reappearance: EventTime | null;
  /** Least distance from the Moon's centre, in Moon radii. */
  minSeparationMoonRadii: number;
  /** Moon's altitude at the middle, degrees. */
  moonAltitudeDeg: number;
  /** Sun's altitude at the middle, degrees. */
  sunAltitudeDeg: number;
  /** True if the target is wholly covered. */
  isCentral: boolean;
}

/** First or last visibility of a planet or star. */
export interface HeliacalEvent {
  /** The body's rising or setting on that day. */
  at: EventTime;
  /** Sun's altitude then, degrees. */
  sunAltitudeDeg: number;
  /** HeliacalKind */
  kind: HeliacalKind;
}

/** Can the thin crescent Moon be seen? Yallop's method. */
export interface Crescent {
  /** Sunset (evening) or sunrise (morning). */
  sunEvent: Time;
  /** Moonset (evening) or moonrise (morning). */
  moonEvent: Time;
  /** Best time to look. */
  bestTime: Time;
  /** Time between the two, minutes. */
  lagMinutes: number;
  /** Angle between Sun and Moon, degrees. */
  arclDeg: number;
  /** Difference of altitude, degrees. */
  arcvDeg: number;
  /** Difference of azimuth, degrees. */
  dazDeg: number;
  /** Width of the crescent, arcminutes. */
  widthArcmin: number;
  /** Yallop's q. */
  q: number;
  /** Yallop's category, 0 = A (easily visible) to 5 = F (not visible). */
  category: number;
}

/** Can the thin crescent Moon be seen? Odeh's method. */
export interface CrescentOdeh {
  /** Best time to look. */
  time: Time;
  /** Difference of altitude, degrees. */
  arcvDeg: number;
  /** Difference of azimuth, degrees. */
  dazDeg: number;
  /** Angle between Sun and Moon, degrees. */
  arclDeg: number;
  /** Width of the crescent, arcminutes. */
  widthArcmin: number;
  /** Odeh's V. */
  v: number;
  /** Odeh's zone, 0 = A (visible to the naked eye) to 3 = D (not visible). */
  zone: number;
}

/**
 * Orbit of a body at a moment. Values without meaning for an open orbit are
 * NaN.
 */
export interface Orbit {
  /** Semi-major axis, AU. */
  semiMajorAxisAu: number;
  /** Eccentricity. */
  eccentricity: number;
  /** Inclination, degrees. */
  inclinationDeg: number;
  /** Longitude of the ascending node, degrees. */
  nodeDeg: number;
  /** Argument of the perihelion, degrees. */
  argPerihelionDeg: number;
  /** Longitude of the perihelion, degrees. */
  perihelionLongitudeDeg: number;
  /** Mean anomaly, degrees. */
  meanAnomalyDeg: number;
  /** True anomaly, degrees. */
  trueAnomalyDeg: number;
  /** Mean longitude, degrees. */
  meanLongitudeDeg: number;
  /** Mean motion, degrees a day. */
  meanMotionDegDay: number;
  /** Period, days. */
  periodDays: number;
  /** Closest distance, AU. */
  perihelionDistanceAu: number;
  /** Farthest distance, AU. */
  aphelionDistanceAu: number;
  /** Perihelion passage, Julian date (TDB). */
  perihelionTimeJdTdb: number;
}

/** Bytes in each structure. */
export const SIZE = {
  Time: 16,
  DateTime: 32,
  DeltaT: 24,
  Place: 24,
  Star: 56,
  NamedStar: 120,
  Constellation: 32,
  Zodiac: 80,
  Position: 88,
  Houses: 144,
  HouseSpeeds: 136,
  AyanamshaValue: 16,
  State: 72,
  Horizontal: 32,
  Appearance: 64,
  EventTime: 24,
  Ingress: 32,
  Station: 40,
  Aspect: 40,
  MoonPhase: 32,
  Season: 32,
  DistanceExtreme: 40,
  LatitudeEvent: 48,
  RiseSetOptions: 32,
  RiseSetEvent: 56,
  EclipsePhase: 48,
  SolarEclipse: 152,
  LocalSolarEclipse: 160,
  SolarEclipseView: 56,
  CentralPoint: 40,
  PathLimit: 24,
  PathLimits: 64,
  LunarEclipse: 200,
  LocalLunarEclipse: 256,
  LunarEclipseView: 32,
  Occultation: 32,
  Transit: 144,
  LocalTransit: 176,
  LocalOccultation: 112,
  HeliacalEvent: 40,
  Crescent: 104,
  CrescentOdeh: 64,
  Orbit: 112,
  Elements: 56,
} as const;

function text(v: DataView, at: number, length: number): string {
  const bytes = new Uint8Array(v.buffer, v.byteOffset + at, length);
  return new TextDecoder().decode(bytes.subarray(0, bytes.indexOf(0)));
}

export function readTime(v: DataView, at: number): Time {
  return new Time(v.getFloat64(at, true), v.getFloat64(at + 8, true));
}

export function readDateTime(v: DataView, at: number): DateTime {
  return {
    second: v.getFloat64(at, true),
    year: v.getInt32(at + 8, true),
    month: v.getInt32(at + 12, true),
    day: v.getInt32(at + 16, true),
    hour: v.getInt32(at + 20, true),
    minute: v.getInt32(at + 24, true),
  };
}

export function readDeltaT(v: DataView, at: number): DeltaT {
  return {
    seconds: v.getFloat64(at, true),
    uncertaintyS: v.getFloat64(at + 8, true),
    source: v.getInt32(at + 16, true) as DeltaTSource,
  };
}

export function readPlace(v: DataView, at: number): Place {
  return {
    latitudeDeg: v.getFloat64(at, true),
    longitudeDeg: v.getFloat64(at + 8, true),
    heightM: v.getFloat64(at + 16, true),
  };
}

export function readStar(v: DataView, at: number): Star {
  return {
    raDeg: v.getFloat64(at, true),
    decDeg: v.getFloat64(at + 8, true),
    epochJd: v.getFloat64(at + 16, true),
    pmRaMasYr: v.getFloat64(at + 24, true),
    pmDecMasYr: v.getFloat64(at + 32, true),
    parallaxMas: v.getFloat64(at + 40, true),
    radialVelocityKmS: v.getFloat64(at + 48, true),
  };
}

export function readNamedStar(v: DataView, at: number): NamedStar {
  return {
    star: readStar(v, at),
    magnitude: v.getFloat64(at + 56, true),
    catalogue: v.getInt32(at + 64, true) as StarCatalogue,
    name: text(v, at + 72, 32),
    bayer: text(v, at + 104, 16),
  };
}

export function readConstellation(v: DataView, at: number): Constellation {
  return {
    name: text(v, at, 24),
    abbreviation: text(v, at + 24, 8),
  };
}

export function readPosition(v: DataView, at: number): Position {
  return {
    longitudeDeg: v.getFloat64(at, true),
    latitudeDeg: v.getFloat64(at + 8, true),
    distanceAu: v.getFloat64(at + 16, true),
    longitudeSpeedDegDay: v.getFloat64(at + 24, true),
    latitudeSpeedDegDay: v.getFloat64(at + 32, true),
    distanceSpeedAuDay: v.getFloat64(at + 40, true),
    rightAscensionDeg: v.getFloat64(at + 48, true),
    declinationDeg: v.getFloat64(at + 56, true),
    rightAscensionSpeedDegDay: v.getFloat64(at + 64, true),
    declinationSpeedDegDay: v.getFloat64(at + 72, true),
    isRetrograde: v.getInt32(at + 80, true) !== 0,
  };
}

export function readHouses(v: DataView, at: number): Houses {
  return {
    cuspsDeg: Array.from({ length: 12 }, (_, i) => v.getFloat64(at + 8 * i, true)),
    ascendantDeg: v.getFloat64(at + 96, true),
    mcDeg: v.getFloat64(at + 104, true),
    armcDeg: v.getFloat64(at + 112, true),
    vertexDeg: v.getFloat64(at + 120, true),
    eastPointDeg: v.getFloat64(at + 128, true),
    obliquityDeg: v.getFloat64(at + 136, true),
  };
}

export function readHouseSpeeds(v: DataView, at: number): HouseSpeeds {
  return {
    cuspsDegDay: Array.from({ length: 12 }, (_, i) => v.getFloat64(at + 8 * i, true)),
    ascendantDegDay: v.getFloat64(at + 96, true),
    mcDegDay: v.getFloat64(at + 104, true),
    armcDegDay: v.getFloat64(at + 112, true),
    vertexDegDay: v.getFloat64(at + 120, true),
    eastPointDegDay: v.getFloat64(at + 128, true),
  };
}

export function readAyanamshaValue(v: DataView, at: number): AyanamshaValue {
  return {
    meanDeg: v.getFloat64(at, true),
    trueDeg: v.getFloat64(at + 8, true),
  };
}

export function readState(v: DataView, at: number): State {
  return {
    positionKm: Array.from({ length: 3 }, (_, i) => v.getFloat64(at + 8 * i, true)),
    velocityKmS: Array.from({ length: 3 }, (_, i) => v.getFloat64(at + 24 + 8 * i, true)),
    longitudeDeg: v.getFloat64(at + 48, true),
    latitudeDeg: v.getFloat64(at + 56, true),
    distanceAu: v.getFloat64(at + 64, true),
  };
}

export function readHorizontal(v: DataView, at: number): Horizontal {
  return {
    altitudeDeg: v.getFloat64(at, true),
    azimuthDeg: v.getFloat64(at + 8, true),
    hourAngleDeg: v.getFloat64(at + 16, true),
    distanceKm: v.getFloat64(at + 24, true),
  };
}

export function readAppearance(v: DataView, at: number): Appearance {
  return {
    phaseAngleDeg: v.getFloat64(at, true),
    illuminatedFraction: v.getFloat64(at + 8, true),
    elongationDeg: v.getFloat64(at + 16, true),
    sunDistanceAu: v.getFloat64(at + 24, true),
    earthDistanceAu: v.getFloat64(at + 32, true),
    magnitude: v.getFloat64(at + 40, true),
    saturnGlobeMagnitude: v.getFloat64(at + 48, true),
    angularDiameterArcsec: v.getFloat64(at + 56, true),
  };
}

export function readEventTime(v: DataView, at: number): EventTime {
  return {
    time: readTime(v, at),
    utUncertaintyS: v.getFloat64(at + 16, true),
  };
}

export function readIngress(v: DataView, at: number): Ingress {
  return {
    at: readEventTime(v, at),
    division: v.getInt32(at + 24, true),
    isDirect: v.getInt32(at + 28, true) !== 0,
  };
}

export function readStation(v: DataView, at: number): Station {
  return {
    at: readEventTime(v, at),
    longitudeDeg: v.getFloat64(at + 24, true),
    isTurningRetrograde: v.getInt32(at + 32, true) !== 0,
  };
}

export function readAspect(v: DataView, at: number): Aspect {
  return {
    at: readEventTime(v, at),
    first: v.getInt32(at + 24, true) as Body,
    second: v.getInt32(at + 28, true) as Body,
    angleDeg: v.getFloat64(at + 32, true),
  };
}

export function readMoonPhase(v: DataView, at: number): MoonPhase {
  return {
    at: readEventTime(v, at),
    phase: v.getInt32(at + 24, true) as MoonPhaseKind,
  };
}

export function readSeason(v: DataView, at: number): Season {
  return {
    at: readEventTime(v, at),
    season: v.getInt32(at + 24, true) as SeasonKind,
  };
}

export function readDistanceExtreme(v: DataView, at: number): DistanceExtreme {
  return {
    at: readEventTime(v, at),
    distanceKm: v.getFloat64(at + 24, true),
    isFarthest: v.getInt32(at + 32, true) !== 0,
  };
}

export function readLatitudeEvent(v: DataView, at: number): LatitudeEvent {
  return {
    at: readEventTime(v, at),
    longitudeDeg: v.getFloat64(at + 24, true),
    latitudeDeg: v.getFloat64(at + 32, true),
    isNorth: v.getInt32(at + 40, true) !== 0,
  };
}

export function readRiseSetEvent(v: DataView, at: number): RiseSetEvent {
  return {
    time: readTime(v, at),
    horizontal: readHorizontal(v, at + 16),
    kind: v.getInt32(at + 48, true) as RiseSetKind,
  };
}

export function readEclipsePhase(v: DataView, at: number): EclipsePhase {
  return {
    begin: readEventTime(v, at),
    end: readEventTime(v, at + 24),
  };
}

export function readSolarEclipse(v: DataView, at: number): SolarEclipse {
  return {
    greatest: readEventTime(v, at),
    partial: readEclipsePhase(v, at + 24),
    centralLine: v.getInt32(at + 148, true) !== 0 ? readEclipsePhase(v, at + 72) : null,
    gamma: v.getFloat64(at + 120, true),
    magnitude: v.getFloat64(at + 128, true),
    kind: v.getInt32(at + 136, true) as EclipseKind,
    saros: v.getInt32(at + 140, true),
    isCentral: v.getInt32(at + 144, true) !== 0,
  };
}

export function readLocalSolarEclipse(v: DataView, at: number): LocalSolarEclipse {
  return {
    maximum: readEventTime(v, at),
    partial: readEclipsePhase(v, at + 24),
    central: v.getInt32(at + 152, true) !== 0 ? readEclipsePhase(v, at + 72) : null,
    magnitude: v.getFloat64(at + 120, true),
    obscuration: v.getFloat64(at + 128, true),
    sunAltitudeDeg: v.getFloat64(at + 136, true),
    kind: v.getInt32(at + 144, true) as EclipseKind,
    saros: v.getInt32(at + 148, true),
  };
}

export function readSolarEclipseView(v: DataView, at: number): SolarEclipseView {
  return {
    magnitude: v.getFloat64(at, true),
    obscuration: v.getFloat64(at + 8, true),
    diameterRatio: v.getFloat64(at + 16, true),
    separationDeg: v.getFloat64(at + 24, true),
    sunAltitudeDeg: v.getFloat64(at + 32, true),
    sunAzimuthDeg: v.getFloat64(at + 40, true),
    kind: v.getInt32(at + 48, true) as EclipseKind,
  };
}

export function readCentralPoint(v: DataView, at: number): CentralPoint {
  return {
    latitudeDeg: v.getFloat64(at, true),
    longitudeDeg: v.getFloat64(at + 8, true),
    sunAltitudeDeg: v.getFloat64(at + 16, true),
    pathWidthKm: v.getFloat64(at + 24, true),
    isTotal: v.getInt32(at + 32, true) !== 0,
  };
}

export function readPathLimit(v: DataView, at: number): PathLimit {
  return {
    latitudeDeg: v.getFloat64(at, true),
    longitudeDeg: v.getFloat64(at + 8, true),
    sunAltitudeDeg: v.getFloat64(at + 16, true),
  };
}

export function readPathLimits(v: DataView, at: number): PathLimits {
  return {
    north: v.getInt32(at + 48, true) !== 0 ? readPathLimit(v, at) : null,
    south: v.getInt32(at + 52, true) !== 0 ? readPathLimit(v, at + 24) : null,
    isTotal: v.getInt32(at + 56, true) !== 0,
  };
}

export function readLunarEclipse(v: DataView, at: number): LunarEclipse {
  return {
    greatest: readEventTime(v, at),
    penumbral: readEclipsePhase(v, at + 24),
    partial: v.getInt32(at + 192, true) !== 0 ? readEclipsePhase(v, at + 72) : null,
    total: v.getInt32(at + 196, true) !== 0 ? readEclipsePhase(v, at + 120) : null,
    umbralMagnitude: v.getFloat64(at + 168, true),
    penumbralMagnitude: v.getFloat64(at + 176, true),
    kind: v.getInt32(at + 184, true) as EclipseKind,
    saros: v.getInt32(at + 188, true),
  };
}

export function readLocalLunarEclipse(v: DataView, at: number): LocalLunarEclipse {
  return {
    eclipse: readLunarEclipse(v, at),
    moonAltitudeDeg: v.getFloat64(at + 200, true),
    moonrise: v.getInt32(at + 244, true) !== 0 ? readTime(v, at + 208) : null,
    moonset: v.getInt32(at + 248, true) !== 0 ? readTime(v, at + 224) : null,
    isVisible: v.getInt32(at + 240, true) !== 0,
  };
}

export function readLunarEclipseView(v: DataView, at: number): LunarEclipseView {
  return {
    umbralMagnitude: v.getFloat64(at, true),
    penumbralMagnitude: v.getFloat64(at + 8, true),
    separationDeg: v.getFloat64(at + 16, true),
    kind: v.getInt32(at + 24, true) as EclipseKind,
  };
}

export function readOccultation(v: DataView, at: number): Occultation {
  return {
    greatest: readEventTime(v, at),
    gamma: v.getFloat64(at + 24, true),
  };
}

export function readTransit(v: DataView, at: number): Transit {
  return {
    greatest: readEventTime(v, at),
    exterior: readEclipsePhase(v, at + 24),
    interior: v.getInt32(at + 136, true) !== 0 ? readEclipsePhase(v, at + 72) : null,
    separationArcsec: v.getFloat64(at + 120, true),
    separationSunRadii: v.getFloat64(at + 128, true),
  };
}

export function readLocalTransit(v: DataView, at: number): LocalTransit {
  return {
    transit: readTransit(v, at),
    sunAltitudeBeginDeg: v.getFloat64(at + 144, true),
    sunAltitudeDeg: v.getFloat64(at + 152, true),
    sunAltitudeEndDeg: v.getFloat64(at + 160, true),
    isVisible: v.getInt32(at + 168, true) !== 0,
  };
}

export function readLocalOccultation(v: DataView, at: number): LocalOccultation {
  return {
    maximum: readEventTime(v, at),
    disappearance: v.getInt32(at + 100, true) !== 0 ? readEventTime(v, at + 24) : null,
    reappearance: v.getInt32(at + 104, true) !== 0 ? readEventTime(v, at + 48) : null,
    minSeparationMoonRadii: v.getFloat64(at + 72, true),
    moonAltitudeDeg: v.getFloat64(at + 80, true),
    sunAltitudeDeg: v.getFloat64(at + 88, true),
    isCentral: v.getInt32(at + 96, true) !== 0,
  };
}

export function readHeliacalEvent(v: DataView, at: number): HeliacalEvent {
  return {
    at: readEventTime(v, at),
    sunAltitudeDeg: v.getFloat64(at + 24, true),
    kind: v.getInt32(at + 32, true) as HeliacalKind,
  };
}

export function readCrescent(v: DataView, at: number): Crescent {
  return {
    sunEvent: readTime(v, at),
    moonEvent: readTime(v, at + 16),
    bestTime: readTime(v, at + 32),
    lagMinutes: v.getFloat64(at + 48, true),
    arclDeg: v.getFloat64(at + 56, true),
    arcvDeg: v.getFloat64(at + 64, true),
    dazDeg: v.getFloat64(at + 72, true),
    widthArcmin: v.getFloat64(at + 80, true),
    q: v.getFloat64(at + 88, true),
    category: v.getInt32(at + 96, true),
  };
}

export function readCrescentOdeh(v: DataView, at: number): CrescentOdeh {
  return {
    time: readTime(v, at),
    arcvDeg: v.getFloat64(at + 16, true),
    dazDeg: v.getFloat64(at + 24, true),
    arclDeg: v.getFloat64(at + 32, true),
    widthArcmin: v.getFloat64(at + 40, true),
    v: v.getFloat64(at + 48, true),
    zone: v.getInt32(at + 56, true),
  };
}

export function readOrbit(v: DataView, at: number): Orbit {
  return {
    semiMajorAxisAu: v.getFloat64(at, true),
    eccentricity: v.getFloat64(at + 8, true),
    inclinationDeg: v.getFloat64(at + 16, true),
    nodeDeg: v.getFloat64(at + 24, true),
    argPerihelionDeg: v.getFloat64(at + 32, true),
    perihelionLongitudeDeg: v.getFloat64(at + 40, true),
    meanAnomalyDeg: v.getFloat64(at + 48, true),
    trueAnomalyDeg: v.getFloat64(at + 56, true),
    meanLongitudeDeg: v.getFloat64(at + 64, true),
    meanMotionDegDay: v.getFloat64(at + 72, true),
    periodDays: v.getFloat64(at + 80, true),
    perihelionDistanceAu: v.getFloat64(at + 88, true),
    aphelionDistanceAu: v.getFloat64(at + 96, true),
    perihelionTimeJdTdb: v.getFloat64(at + 104, true),
  };
}

/** The functions of the compiled library; all values are numbers. */
export interface Library {
  aeph_alloc(size: number): number;
  aeph_free(memory: number): void;
  aeph_last_error(buffer: number, capacity: number): number;
  aeph_version(buffer: number, capacity: number): number;
  aeph_interface(): number;
  aeph_load_built_in(out: number): number;
  aeph_load_file(path: number, out: number): number;
  aeph_load_bytes(bytes: number, count: number, out: number): number;
  aeph_add_file(engine: number, path: number): number;
  aeph_add_bytes(engine: number, bytes: number, count: number): number;
  aeph_close(engine: number): void;
  aeph_set_fixed_delta_t(engine: number, seconds: number): number;
  aeph_set_tidal_acceleration(engine: number, acceleration: number): number;
  aeph_reset_delta_t(engine: number): number;
  aeph_get_delta_t(engine: number, time: number, out: number): number;
  aeph_prepare(engine: number, start: number, end: number): number;
  aeph_coverage(engine: number, body: number, start: number, end: number): number;
  aeph_time_from_utc(year: number, month: number, day: number, hour: number, minute: number, second: number, out: number): number;
  aeph_time_from_local(year: number, month: number, day: number, hour: number, minute: number, second: number, utcOffsetHours: number, out: number): number;
  aeph_time_from_calendar(scale: number, year: number, month: number, day: number, hour: number, minute: number, second: number, calendar: number, out: number): number;
  aeph_time_from_jd(scale: number, jd1: number, jd2: number, out: number): number;
  aeph_time_add_seconds(time: number, seconds: number, out: number): number;
  aeph_time_to_utc(time: number, out: number): number;
  aeph_time_to_local(time: number, utcOffsetHours: number, out: number): number;
  aeph_time_to_calendar(time: number, scale: number, calendar: number, out: number): number;
  aeph_time_to_jd(time: number, scale: number, jd1: number, jd2: number): number;
  aeph_date_to_jd(year: number, month: number, day: number, calendar: number, out: number): number;
  aeph_jd_to_date(jd1: number, jd2: number, calendar: number, out: number): number;
  aeph_positions(engine: number, bodies: number, count: number, time: number, place: number, zodiac: number, out: number): number;
  aeph_get_position(engine: number, body: number, time: number, place: number, zodiac: number, out: number): number;
  aeph_observe(engine: number, body: number, center: number, time: number, correction: number, frame: number, out: number): number;
  aeph_observe_at(engine: number, body: number, place: number, time: number, correction: number, frame: number, out: number): number;
  aeph_heliocentric_longitude(engine: number, body: number, time: number, zodiac: number, out: number): number;
  aeph_get_appearance(engine: number, body: number, time: number, out: number): number;
  aeph_get_orbit(engine: number, body: number, time: number, frame: number, out: number): number;
  aeph_get_houses(engine: number, place: number, time: number, system: number, zodiac: number, out: number): number;
  aeph_get_house_speeds(engine: number, place: number, time: number, system: number, zodiac: number, out: number): number;
  aeph_house_of(houses: number, longitudeDeg: number, out: number): number;
  aeph_house_position(engine: number, body: number, place: number, time: number, system: number, out: number): number;
  aeph_gauquelin_sector(engine: number, body: number, place: number, time: number, out: number): number;
  aeph_get_ayanamsha(zodiac: number, time: number, out: number): number;
  aeph_sidereal_time(engine: number, time: number, longitudeDeg: number, out: number): number;
  aeph_equation_of_time(engine: number, time: number, out: number): number;
  aeph_star_count(): number;
  aeph_star_at(index: number, out: number): number;
  aeph_find_star(name: number, out: number): number;
  aeph_get_constellation(engine: number, body: number, time: number, place: number, out: number): number;
  aeph_find_constellation(rightAscensionDeg: number, declinationDeg: number, out: number): number;
  aeph_star_position(engine: number, star: number, time: number, place: number, zodiac: number, out: number): number;
  aeph_small_body_open(engine: number, elements: number, start: number, end: number, out: number): number;
  aeph_small_body_close(smallBody: number): void;
  aeph_small_body_position(engine: number, smallBody: number, time: number, place: number, zodiac: number, out: number): number;
  aeph_body_name(body: number, buffer: number, capacity: number): number;
  aeph_body_from_name(name: number, out: number): number;
  aeph_house_system_name(system: number, buffer: number, capacity: number): number;
  aeph_house_system_from_name(name: number, out: number): number;
  aeph_ayanamsha_name(ayanamsha: number, buffer: number, capacity: number): number;
  aeph_ayanamsha_from_name(name: number, out: number): number;
  aeph_ingresses(engine: number, body: number, divisionDeg: number, start: number, end: number, zodiac: number, out: number, count: number): number;
  aeph_longitude_crossings(engine: number, body: number, longitudeDeg: number, start: number, end: number, zodiac: number, out: number, count: number): number;
  aeph_heliocentric_crossings(engine: number, body: number, longitudeDeg: number, start: number, end: number, zodiac: number, out: number, count: number): number;
  aeph_aspects(engine: number, a: number, b: number, angleDeg: number, start: number, end: number, out: number, count: number): number;
  aeph_all_aspects(engine: number, bodies: number, bodyCount: number, anglesDeg: number, angleCount: number, start: number, end: number, out: number, count: number): number;
  aeph_moon_phases(engine: number, start: number, end: number, out: number, count: number): number;
  aeph_seasons(engine: number, start: number, end: number, out: number, count: number): number;
  aeph_stations(engine: number, body: number, start: number, end: number, zodiac: number, out: number, count: number): number;
  aeph_closest_and_farthest(engine: number, body: number, center: number, start: number, end: number, out: number, count: number): number;
  aeph_node_crossings(engine: number, body: number, start: number, end: number, out: number, count: number): number;
  aeph_latitude_extremes(engine: number, body: number, start: number, end: number, out: number, count: number): number;
  aeph_twilight_options(twilight: number, out: number): number;
  aeph_next_rise_set(engine: number, body: number, place: number, after: number, kind: number, options: number, out: number): number;
  aeph_rise_set(engine: number, body: number, star: number, place: number, start: number, end: number, options: number, out: number, count: number): number;
  aeph_altitude_azimuth(engine: number, body: number, star: number, place: number, time: number, out: number): number;
  aeph_solar_eclipses(engine: number, start: number, end: number, out: number, count: number): number;
  aeph_solar_eclipses_at(engine: number, place: number, start: number, end: number, out: number, count: number): number;
  aeph_get_solar_eclipse_view(engine: number, place: number, time: number, out: number): number;
  aeph_solar_eclipse_center(engine: number, time: number, out: number): number;
  aeph_solar_eclipse_limits(engine: number, time: number, out: number): number;
  aeph_lunar_eclipses(engine: number, start: number, end: number, shadow: number, out: number, count: number): number;
  aeph_lunar_eclipses_at(engine: number, place: number, start: number, end: number, shadow: number, out: number, count: number): number;
  aeph_get_lunar_eclipse_view(engine: number, time: number, shadow: number, out: number): number;
  aeph_occultations(engine: number, body: number, star: number, start: number, end: number, out: number, count: number): number;
  aeph_occultations_at(engine: number, body: number, star: number, place: number, start: number, end: number, out: number, count: number): number;
  aeph_transits(engine: number, planet: number, start: number, end: number, out: number, count: number): number;
  aeph_transits_at(engine: number, planet: number, place: number, start: number, end: number, out: number, count: number): number;
  aeph_heliacal_events(engine: number, body: number, star: number, place: number, start: number, end: number, arcusVisionisDeg: number, out: number, count: number): number;
  aeph_get_crescent(engine: number, place: number, start: number, session: number, out: number): number;
  aeph_get_crescent_odeh(engine: number, place: number, start: number, session: number, out: number): number;
}

/**
 * The same functions, but an argument that is not a number, or a fraction
 * where a whole number is meant, throws instead of being cut to one.
 */
export function checked(l: Library): Library {
  return {
    aeph_alloc: l.aeph_alloc,
    aeph_free: l.aeph_free,
    aeph_last_error: l.aeph_last_error,
    aeph_version: l.aeph_version,
    aeph_interface: l.aeph_interface,
    aeph_load_built_in: l.aeph_load_built_in,
    aeph_load_file: l.aeph_load_file,
    aeph_load_bytes: l.aeph_load_bytes,
    aeph_add_file: l.aeph_add_file,
    aeph_add_bytes: l.aeph_add_bytes,
    aeph_close: l.aeph_close,
    aeph_set_fixed_delta_t: (engine, seconds) =>
      l.aeph_set_fixed_delta_t(
        engine,
        real("seconds", seconds),
      ),
    aeph_set_tidal_acceleration: (engine, acceleration) =>
      l.aeph_set_tidal_acceleration(
        engine,
        real("acceleration", acceleration),
      ),
    aeph_reset_delta_t: l.aeph_reset_delta_t,
    aeph_get_delta_t: l.aeph_get_delta_t,
    aeph_prepare: l.aeph_prepare,
    aeph_coverage: (engine, body, start, end) =>
      l.aeph_coverage(
        engine,
        whole("body", body, ErrorCode.BadCode),
        start,
        end,
      ),
    aeph_time_from_utc: (year, month, day, hour, minute, second, out) =>
      l.aeph_time_from_utc(
        whole("year", year, ErrorCode.InvalidDate),
        whole("month", month, ErrorCode.InvalidDate),
        whole("day", day, ErrorCode.InvalidDate),
        whole("hour", hour, ErrorCode.InvalidDate),
        whole("minute", minute, ErrorCode.InvalidDate),
        real("second", second),
        out,
      ),
    aeph_time_from_local: (year, month, day, hour, minute, second, utcOffsetHours, out) =>
      l.aeph_time_from_local(
        whole("year", year, ErrorCode.InvalidDate),
        whole("month", month, ErrorCode.InvalidDate),
        whole("day", day, ErrorCode.InvalidDate),
        whole("hour", hour, ErrorCode.InvalidDate),
        whole("minute", minute, ErrorCode.InvalidDate),
        real("second", second),
        real("utcOffsetHours", utcOffsetHours),
        out,
      ),
    aeph_time_from_calendar: (scale, year, month, day, hour, minute, second, calendar, out) =>
      l.aeph_time_from_calendar(
        whole("scale", scale, ErrorCode.BadCode),
        whole("year", year, ErrorCode.InvalidDate),
        whole("month", month, ErrorCode.InvalidDate),
        whole("day", day, ErrorCode.InvalidDate),
        whole("hour", hour, ErrorCode.InvalidDate),
        whole("minute", minute, ErrorCode.InvalidDate),
        real("second", second),
        whole("calendar", calendar, ErrorCode.BadCode),
        out,
      ),
    aeph_time_from_jd: (scale, jd1, jd2, out) =>
      l.aeph_time_from_jd(
        whole("scale", scale, ErrorCode.BadCode),
        real("jd1", jd1),
        real("jd2", jd2),
        out,
      ),
    aeph_time_add_seconds: (time, seconds, out) =>
      l.aeph_time_add_seconds(
        time,
        real("seconds", seconds),
        out,
      ),
    aeph_time_to_utc: l.aeph_time_to_utc,
    aeph_time_to_local: (time, utcOffsetHours, out) =>
      l.aeph_time_to_local(
        time,
        real("utcOffsetHours", utcOffsetHours),
        out,
      ),
    aeph_time_to_calendar: (time, scale, calendar, out) =>
      l.aeph_time_to_calendar(
        time,
        whole("scale", scale, ErrorCode.BadCode),
        whole("calendar", calendar, ErrorCode.BadCode),
        out,
      ),
    aeph_time_to_jd: (time, scale, jd1, jd2) =>
      l.aeph_time_to_jd(
        time,
        whole("scale", scale, ErrorCode.BadCode),
        jd1,
        jd2,
      ),
    aeph_date_to_jd: (year, month, day, calendar, out) =>
      l.aeph_date_to_jd(
        whole("year", year, ErrorCode.InvalidDate),
        whole("month", month, ErrorCode.InvalidDate),
        whole("day", day, ErrorCode.InvalidDate),
        whole("calendar", calendar, ErrorCode.BadCode),
        out,
      ),
    aeph_jd_to_date: (jd1, jd2, calendar, out) =>
      l.aeph_jd_to_date(
        real("jd1", jd1),
        real("jd2", jd2),
        whole("calendar", calendar, ErrorCode.BadCode),
        out,
      ),
    aeph_positions: l.aeph_positions,
    aeph_get_position: (engine, body, time, place, zodiac, out) =>
      l.aeph_get_position(
        engine,
        whole("body", body, ErrorCode.BadCode),
        time,
        place,
        zodiac,
        out,
      ),
    aeph_observe: (engine, body, center, time, correction, frame, out) =>
      l.aeph_observe(
        engine,
        whole("body", body, ErrorCode.BadCode),
        whole("center", center, ErrorCode.BadCode),
        time,
        whole("correction", correction, ErrorCode.BadCode),
        whole("frame", frame, ErrorCode.BadCode),
        out,
      ),
    aeph_observe_at: (engine, body, place, time, correction, frame, out) =>
      l.aeph_observe_at(
        engine,
        whole("body", body, ErrorCode.BadCode),
        place,
        time,
        whole("correction", correction, ErrorCode.BadCode),
        whole("frame", frame, ErrorCode.BadCode),
        out,
      ),
    aeph_heliocentric_longitude: (engine, body, time, zodiac, out) =>
      l.aeph_heliocentric_longitude(
        engine,
        whole("body", body, ErrorCode.BadCode),
        time,
        zodiac,
        out,
      ),
    aeph_get_appearance: (engine, body, time, out) =>
      l.aeph_get_appearance(
        engine,
        whole("body", body, ErrorCode.BadCode),
        time,
        out,
      ),
    aeph_get_orbit: (engine, body, time, frame, out) =>
      l.aeph_get_orbit(
        engine,
        whole("body", body, ErrorCode.BadCode),
        time,
        whole("frame", frame, ErrorCode.BadCode),
        out,
      ),
    aeph_get_houses: (engine, place, time, system, zodiac, out) =>
      l.aeph_get_houses(
        engine,
        place,
        time,
        whole("system", system, ErrorCode.BadCode),
        zodiac,
        out,
      ),
    aeph_get_house_speeds: (engine, place, time, system, zodiac, out) =>
      l.aeph_get_house_speeds(
        engine,
        place,
        time,
        whole("system", system, ErrorCode.BadCode),
        zodiac,
        out,
      ),
    aeph_house_of: (houses, longitudeDeg, out) =>
      l.aeph_house_of(
        houses,
        real("longitudeDeg", longitudeDeg),
        out,
      ),
    aeph_house_position: (engine, body, place, time, system, out) =>
      l.aeph_house_position(
        engine,
        whole("body", body, ErrorCode.BadCode),
        place,
        time,
        whole("system", system, ErrorCode.BadCode),
        out,
      ),
    aeph_gauquelin_sector: (engine, body, place, time, out) =>
      l.aeph_gauquelin_sector(
        engine,
        whole("body", body, ErrorCode.BadCode),
        place,
        time,
        out,
      ),
    aeph_get_ayanamsha: l.aeph_get_ayanamsha,
    aeph_sidereal_time: (engine, time, longitudeDeg, out) =>
      l.aeph_sidereal_time(
        engine,
        time,
        real("longitudeDeg", longitudeDeg),
        out,
      ),
    aeph_equation_of_time: l.aeph_equation_of_time,
    aeph_star_count: l.aeph_star_count,
    aeph_star_at: (index, out) => l.aeph_star_at(whole("index", index, ErrorCode.BadCode), out),
    aeph_find_star: l.aeph_find_star,
    aeph_get_constellation: (engine, body, time, place, out) =>
      l.aeph_get_constellation(
        engine,
        whole("body", body, ErrorCode.BadCode),
        time,
        place,
        out,
      ),
    aeph_find_constellation: (rightAscensionDeg, declinationDeg, out) =>
      l.aeph_find_constellation(
        real("rightAscensionDeg", rightAscensionDeg),
        real("declinationDeg", declinationDeg),
        out,
      ),
    aeph_star_position: l.aeph_star_position,
    aeph_small_body_open: l.aeph_small_body_open,
    aeph_small_body_close: l.aeph_small_body_close,
    aeph_small_body_position: l.aeph_small_body_position,
    aeph_body_name: (body, buffer, capacity) =>
      l.aeph_body_name(
        whole("body", body, ErrorCode.BadCode),
        buffer,
        capacity,
      ),
    aeph_body_from_name: l.aeph_body_from_name,
    aeph_house_system_name: (system, buffer, capacity) =>
      l.aeph_house_system_name(
        whole("system", system, ErrorCode.BadCode),
        buffer,
        capacity,
      ),
    aeph_house_system_from_name: l.aeph_house_system_from_name,
    aeph_ayanamsha_name: (ayanamsha, buffer, capacity) =>
      l.aeph_ayanamsha_name(
        whole("ayanamsha", ayanamsha, ErrorCode.BadCode),
        buffer,
        capacity,
      ),
    aeph_ayanamsha_from_name: l.aeph_ayanamsha_from_name,
    aeph_ingresses: (engine, body, divisionDeg, start, end, zodiac, out, count) =>
      l.aeph_ingresses(
        engine,
        whole("body", body, ErrorCode.BadCode),
        real("divisionDeg", divisionDeg),
        start,
        end,
        zodiac,
        out,
        count,
      ),
    aeph_longitude_crossings: (engine, body, longitudeDeg, start, end, zodiac, out, count) =>
      l.aeph_longitude_crossings(
        engine,
        whole("body", body, ErrorCode.BadCode),
        real("longitudeDeg", longitudeDeg),
        start,
        end,
        zodiac,
        out,
        count,
      ),
    aeph_heliocentric_crossings: (engine, body, longitudeDeg, start, end, zodiac, out, count) =>
      l.aeph_heliocentric_crossings(
        engine,
        whole("body", body, ErrorCode.BadCode),
        real("longitudeDeg", longitudeDeg),
        start,
        end,
        zodiac,
        out,
        count,
      ),
    aeph_aspects: (engine, a, b, angleDeg, start, end, out, count) =>
      l.aeph_aspects(
        engine,
        whole("a", a, ErrorCode.BadCode),
        whole("b", b, ErrorCode.BadCode),
        real("angleDeg", angleDeg),
        start,
        end,
        out,
        count,
      ),
    aeph_all_aspects: l.aeph_all_aspects,
    aeph_moon_phases: l.aeph_moon_phases,
    aeph_seasons: l.aeph_seasons,
    aeph_stations: (engine, body, start, end, zodiac, out, count) =>
      l.aeph_stations(
        engine,
        whole("body", body, ErrorCode.BadCode),
        start,
        end,
        zodiac,
        out,
        count,
      ),
    aeph_closest_and_farthest: (engine, body, center, start, end, out, count) =>
      l.aeph_closest_and_farthest(
        engine,
        whole("body", body, ErrorCode.BadCode),
        whole("center", center, ErrorCode.BadCode),
        start,
        end,
        out,
        count,
      ),
    aeph_node_crossings: (engine, body, start, end, out, count) =>
      l.aeph_node_crossings(
        engine,
        whole("body", body, ErrorCode.BadCode),
        start,
        end,
        out,
        count,
      ),
    aeph_latitude_extremes: (engine, body, start, end, out, count) =>
      l.aeph_latitude_extremes(
        engine,
        whole("body", body, ErrorCode.BadCode),
        start,
        end,
        out,
        count,
      ),
    aeph_twilight_options: (twilight, out) =>
      l.aeph_twilight_options(
        whole("twilight", twilight, ErrorCode.BadCode),
        out,
      ),
    aeph_next_rise_set: (engine, body, place, after, kind, options, out) =>
      l.aeph_next_rise_set(
        engine,
        whole("body", body, ErrorCode.BadCode),
        place,
        after,
        whole("kind", kind, ErrorCode.BadCode),
        options,
        out,
      ),
    aeph_rise_set: (engine, body, star, place, start, end, options, out, count) =>
      l.aeph_rise_set(
        engine,
        whole("body", body, ErrorCode.BadCode),
        star,
        place,
        start,
        end,
        options,
        out,
        count,
      ),
    aeph_altitude_azimuth: (engine, body, star, place, time, out) =>
      l.aeph_altitude_azimuth(
        engine,
        whole("body", body, ErrorCode.BadCode),
        star,
        place,
        time,
        out,
      ),
    aeph_solar_eclipses: l.aeph_solar_eclipses,
    aeph_solar_eclipses_at: l.aeph_solar_eclipses_at,
    aeph_get_solar_eclipse_view: l.aeph_get_solar_eclipse_view,
    aeph_solar_eclipse_center: l.aeph_solar_eclipse_center,
    aeph_solar_eclipse_limits: l.aeph_solar_eclipse_limits,
    aeph_lunar_eclipses: (engine, start, end, shadow, out, count) =>
      l.aeph_lunar_eclipses(
        engine,
        start,
        end,
        whole("shadow", shadow, ErrorCode.BadCode),
        out,
        count,
      ),
    aeph_lunar_eclipses_at: (engine, place, start, end, shadow, out, count) =>
      l.aeph_lunar_eclipses_at(
        engine,
        place,
        start,
        end,
        whole("shadow", shadow, ErrorCode.BadCode),
        out,
        count,
      ),
    aeph_get_lunar_eclipse_view: (engine, time, shadow, out) =>
      l.aeph_get_lunar_eclipse_view(
        engine,
        time,
        whole("shadow", shadow, ErrorCode.BadCode),
        out,
      ),
    aeph_occultations: (engine, body, star, start, end, out, count) =>
      l.aeph_occultations(
        engine,
        whole("body", body, ErrorCode.BadCode),
        star,
        start,
        end,
        out,
        count,
      ),
    aeph_occultations_at: (engine, body, star, place, start, end, out, count) =>
      l.aeph_occultations_at(
        engine,
        whole("body", body, ErrorCode.BadCode),
        star,
        place,
        start,
        end,
        out,
        count,
      ),
    aeph_transits: (engine, planet, start, end, out, count) =>
      l.aeph_transits(
        engine,
        whole("planet", planet, ErrorCode.BadCode),
        start,
        end,
        out,
        count,
      ),
    aeph_transits_at: (engine, planet, place, start, end, out, count) =>
      l.aeph_transits_at(
        engine,
        whole("planet", planet, ErrorCode.BadCode),
        place,
        start,
        end,
        out,
        count,
      ),
    aeph_heliacal_events: (engine, body, star, place, start, end, arcusVisionisDeg, out, count) =>
      l.aeph_heliacal_events(
        engine,
        whole("body", body, ErrorCode.BadCode),
        star,
        place,
        start,
        end,
        real("arcusVisionisDeg", arcusVisionisDeg),
        out,
        count,
      ),
    aeph_get_crescent: (engine, place, start, session, out) =>
      l.aeph_get_crescent(
        engine,
        place,
        start,
        whole("session", session, ErrorCode.BadCode),
        out,
      ),
    aeph_get_crescent_odeh: (engine, place, start, session, out) =>
      l.aeph_get_crescent_odeh(
        engine,
        place,
        start,
        whole("session", session, ErrorCode.BadCode),
        out,
      ),
  };
}
