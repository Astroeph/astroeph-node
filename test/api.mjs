// The same checks for astroeph-node and astroeph-wasm. `reference.json` holds
// results taken directly from the Rust library.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

/** Degrees, AU or days: far below anything visible, above rounding. */
const CLOSE = 1e-9;

function close(got, want, what, tolerance = CLOSE) {
  const full = Math.abs(want) > 180 && Math.abs(got - want) > 180 ? 360 : 0;
  const d = Math.abs(Math.abs(got - want) - full);
  assert.ok(d <= tolerance * Math.max(1, Math.abs(want) / 1000), `${what}: ${got} is not ${want}`);
}

export function runTests(api) {
  const { Engine, Time, Body, Ayanamsha, HouseSystem, RiseSetKind, EclipseKind, ErrorCode } = api;
  const reference = JSON.parse(readFileSync(new URL("reference.json", import.meta.url), "utf8"));
  const eph = Engine.loadBuiltIn();
  const kathmandu = { latitudeDeg: 27.7172, longitudeDeg: 85.324, heightM: 1400 };

  reference.charts.forEach((chart) => {
    const [year, month, day, hour, minute, second] = chart.date;
    test(`chart ${year}-${month}-${day}`, () => {
      const date = { year, month, day, hour, minute, second };
      const t = Time.fromLocal(date, chart.zone);
      assert.deepEqual([t.jd1, t.jd2], chart.time);
      const back = t.toLocal(chart.zone);
      close(back.second, second, "second", 2e-5);
      assert.deepEqual({ ...back, second }, date);

      const dt = eph.deltaT(t);
      close(dt.seconds, chart.deltaT[0], "Delta T");
      close(dt.uncertaintyS, chart.deltaT[1], "Delta T uncertainty");

      const [latitudeDeg, longitudeDeg, heightM] = chart.place;
      const place = { latitudeDeg, longitudeDeg, heightM };
      const views = [
        [chart.tropical, {}],
        [chart.lahiriFromPlace, { place, sidereal: Ayanamsha.Lahiri }],
      ];
      for (const [want, view] of views) {
        const all = eph.positions(chart.bodies, t, view);
        all.forEach((p, i) => {
          const got = [
            p.longitudeDeg,
            p.latitudeDeg,
            p.distanceAu,
            p.longitudeSpeedDegDay,
            p.rightAscensionDeg,
            p.declinationDeg,
          ];
          // Speeds are differences over two minutes: less exact.
          got.forEach((x, k) => close(x, want[i][k], `${chart.bodies[i]}/${k}`, k === 3 ? 1e-7 : CLOSE));
          assert.equal(p.isRetrograde, p.longitudeSpeedDegDay < 0);
        });
        assert.deepEqual(eph.position(chart.bodies[4], t, view), all[4]);
      }
      for (const [system, ...want] of chart.lahiriHouses) {
        const h = eph.houses(place, t, system, { sidereal: Ayanamsha.Lahiri });
        const got = [...h.cuspsDeg, h.ascendantDeg, h.mcDeg, h.vertexDeg];
        got.forEach((x, k) => close(x, want[k], `${api.houseSystemName(system)} ${k}`, 1e-8));
      }
      assert.equal(chart.ayanamshas.length, Object.keys(Ayanamsha).length);
      for (const [code, want] of chart.ayanamshas) {
        close(api.ayanamsha(code, t).trueDeg, want, api.ayanamshaName(code));
      }
      const rise = eph.nextRiseSet(Body.Sun, place, t, RiseSetKind.Rise);
      close(rise.time.jd1 + rise.time.jd2, chart.sunrise[0] + chart.sunrise[1], "sunrise", 1e-8);
      const mars = eph.observe(Body.Mars, t, {
        from: Body.Sun,
        correction: api.Correction.None,
        frame: api.Frame.EclipticJ2000,
      });
      mars.positionKm.forEach((x, k) => close(x, chart.marsFromSun[k], "Mars from the Sun", 1e-6));
    });
  });

  test("events of 2026 and 2027", () => {
    const [a, b] = [Time.fromUtc({ year: 2026 }), Time.fromUtc({ year: 2028 })];
    const sidereal = Ayanamsha.Lahiri;
    const found = {
      moonPhases: eph.moonPhases(a, b).map((e) => [e.at, e.phase]),
      seasons: eph.seasons(a, b).map((e) => [e.at, e.season]),
      mercuryStations: eph
        .stations(Body.Mercury, a, b, { sidereal })
        .map((e) => [e.at, e.longitudeDeg, Number(e.isTurningRetrograde)]),
      marsIngresses: eph
        .ingresses(Body.Mars, a, b, { sidereal })
        .map((e) => [e.at, e.division, Number(e.isDirect)]),
      solarEclipses: eph
        .solarEclipses(a, b)
        .map((e) => [e.greatest, e.gamma, e.magnitude, e.saros, Number(e.centralLine !== null)]),
      solarEclipsesAtKathmandu: eph
        .solarEclipsesAt(kathmandu, a, b)
        .map((e) => [e.maximum, e.magnitude, e.sunAltitudeDeg]),
      lunarEclipsesAtKathmandu: eph
        .lunarEclipsesAt(kathmandu, a, b)
        .map((e) => [e.eclipse.greatest, e.eclipse.umbralMagnitude, e.moonAltitudeDeg, Number(e.isVisible)]),
    };
    for (const [name, want] of Object.entries(reference.events)) {
      assert.equal(found[name].length, want.length, name);
      found[name].forEach(([at, ...rest], i) => {
        const [jd1, jd2, ...values] = want[i];
        // A millisecond; other values change by at most 1e-6 in that time.
        close(at.time.jd1 + at.time.jd2, jd1 + jd2, name, 2e-8);
        assert.ok(at.utUncertaintyS > 0);
        rest.forEach((x, k) => close(x, values[k], `${name} ${i}/${k}`, 1e-5));
      });
    }
    const total = eph.solarEclipses(a, b)[1];
    assert.equal(total.kind, EclipseKind.Total);
    const center = eph.solarEclipseCenter(total.greatest.time);
    assert.ok(center.isTotal && center.pathWidthKm > 250 && center.pathWidthKm < 330);
    assert.equal(eph.solarEclipseCenter(a), null);
    const limits = eph.solarEclipseLimits(total.greatest.time);
    assert.ok(limits.isTotal && limits.north.longitudeDeg > center.longitudeDeg);
    assert.ok(limits.south.longitudeDeg < center.longitudeDeg);
    assert.equal(eph.solarEclipseLimits(a), null);
  });

  test("transits and constellations", () => {
    const [a, b] = [Time.fromUtc({ year: 2032 }), Time.fromUtc({ year: 2033 })];
    const [mercury] = eph.transits(Body.Mercury, a, b);
    close(mercury.separationArcsec, 572.1, "separation", 0.1);
    const { month, day, hour, minute } = mercury.greatest.time.toUtc();
    assert.deepEqual([month, day, hour, minute], [11, 13, 8, 54]);
    assert.ok(mercury.interior.begin.time.toJd() > mercury.exterior.begin.time.toJd());
    const [here] = eph.transitsAt(Body.Mercury, kathmandu, a, b);
    assert.ok(here.isVisible && here.sunAltitudeBeginDeg > here.sunAltitudeEndDeg);
    assert.equal(eph.transits(Body.Venus, a, b).length, 0);
    assert.throws(() => eph.transits(Body.Mars, a, b), api.AstroEphError);

    const t = Time.fromUtc({ year: 2026, month: 12, day: 10 });
    assert.deepEqual(eph.constellation(Body.Sun, t), { name: "Ophiuchus", abbreviation: "Oph" });
    assert.ok(eph.constellation(Body.Moon, t, kathmandu).name.length > 2);
    assert.equal(api.findConstellation(213.915, 19.182).name, "Boötes");
    assert.throws(() => api.findConstellation(0, 91), api.AstroEphError);
  });

  test("time", () => {
    const now = new Date(1_790_000_000_123);
    assert.equal(Time.fromDate(now).toDate().getTime(), now.getTime());
    const old = new Date(Date.UTC(1900, 0, 1, 6));
    assert.equal(Time.fromDate(old).toDate().getTime(), old.getTime());
    close(Time.fromJd(2451545, api.TimeScale.Tt).toJd(api.TimeScale.Tt), 2451545, "J2000");
    const t = Time.fromUtc({ year: 2026 });
    assert.equal(t.addDays(1).toUtc().day, 2);
    const julian = Time.fromCalendar({ year: 1500, month: 2, day: 29 });
    assert.ok(julian.jd1 > 0);
    assert.throws(() => Time.fromUtc({ year: 2026, month: 2, day: 30 }), {
      name: "AstroEphError",
      code: ErrorCode.InvalidDate,
    });
  });

  test("only whole numbers where whole numbers are meant", () => {
    const t = Time.fromUtc({ year: 2026 });
    const fails = (code, run) => assert.throws(run, { name: "AstroEphError", code });
    const day = { year: 1990, month: 7, day: 4 };
    for (const wrong of [
      { ...day, hour: 18.75 },
      { ...day, minute: 30.5 },
      { ...day, hour: NaN },
      { ...day, day: 4.5 },
      { ...day, month: "7" },
      { ...day, year: 2 ** 32 + 1990 },
      {},
    ]) {
      fails(ErrorCode.InvalidDate, () => Time.fromLocal(wrong, 0));
      fails(ErrorCode.InvalidDate, () => Time.fromUtc(wrong));
      fails(ErrorCode.InvalidDate, () => Time.fromCalendar(wrong));
    }
    assert.equal(Time.fromLocal({ ...day, second: 30.25 }, 0).toLocal(0).second, 30.25);
    fails(ErrorCode.NotFinite, () => Time.fromLocal(day));
    for (const wrong of [undefined, null, 1.5, NaN, "1", 2 ** 32 + 301]) {
      fails(ErrorCode.BadCode, () => eph.position(wrong, t));
      fails(ErrorCode.BadCode, () => eph.positions([Body.Sun, wrong], t));
      fails(ErrorCode.BadCode, () => eph.altitudeAzimuth(wrong, kathmandu, t));
      fails(ErrorCode.BadCode, () => eph.nextRiseSet(Body.Sun, kathmandu, t, wrong));
      fails(ErrorCode.BadCode, () => eph.houses(kathmandu, t, wrong));
      fails(ErrorCode.BadCode, () => api.bodyName(wrong));
      fails(ErrorCode.BadCode, () => api.twilight(wrong));
    }
    fails(ErrorCode.BadCode, () => eph.positions([, Body.Sun], t));
    fails(ErrorCode.BadCode, () => eph.position(Body.Sun, t, { sidereal: 1.5 }));
    fails(ErrorCode.BadCode, () =>
      eph.nextRiseSet(Body.Sun, kathmandu, t, RiseSetKind.Rise, { limb: 0.5 }),
    );
    fails(ErrorCode.BadCode, () =>
      eph.nextRiseSet(Body.Sun, kathmandu, t, RiseSetKind.Rise, { refraction: NaN }),
    );
  });

  test("dates read back in the calendar they were written in", () => {
    // A birth long ago, when the Julian calendar was in use.
    const birth = { year: 1452, month: 4, day: 15, hour: 21, minute: 40, second: 0 };
    const t = Time.fromCalendar(birth);
    assert.deepEqual(t.toCalendar(), birth);
    assert.equal(t.toLocal(0).day, 24);
    assert.equal(t.toCalendar(api.TimeScale.Ut1, api.Calendar.Gregorian).day, 24);
    const ides = { year: -43, month: 3, day: 15, hour: 0, minute: 0, second: 0 };
    assert.deepEqual(Time.fromCalendar(ides).toCalendar(), ides);
    const { Tt } = api.TimeScale;
    assert.deepEqual(Time.fromCalendar(ides, Tt).toCalendar(Tt), ides);
    assert.throws(() => t.toCalendar(9), { code: ErrorCode.BadCode });
  });

  test("the usual air", () => {
    const dusk = api.twilight(api.Twilight.Civil);
    assert.deepEqual([dusk.pressureHpa, dusk.temperatureC], [1010, 10]);
    const t = Time.fromUtc({ year: 2026 });
    const rise = (options) =>
      eph.nextRiseSet(Body.Sun, kathmandu, t, RiseSetKind.Rise, {
        refraction: api.Refraction.Bennett,
        ...options,
      }).time;
    assert.deepEqual(rise(dusk), rise({ ...dusk, pressureHpa: 0, temperatureC: 0 }));
    assert.deepEqual(rise({ pressureHpa: 0 }), rise({}));
  });

  test("a library of another version is refused", async () => {
    const { getBackend, setBackend } = await import("../dist/backend.js");
    const now = getBackend();
    for (const aeph_interface of [undefined, () => 1]) {
      const library = { ...now.library, aeph_interface };
      assert.throws(() => setBackend({ ...now, library }), /build it again/);
    }
    assert.equal(getBackend(), now);
  });

  test("stars and own ayanamshas", () => {
    const t = Time.fromUtc({ year: 2026 });
    const spica = api.findStar("Chitra");
    assert.equal(spica.name, "Spica");
    assert.equal(api.findStar("nothing"), null);
    assert.equal(api.namedStars().length, 1935);
    const unnamed = api.findStar("61 Cyg");
    assert.deepEqual([unnamed.name, unnamed.bayer], ["", "61 Cyg"]);
    const place = eph.starPosition(spica.star, t, { sidereal: Ayanamsha.Lahiri });
    close(place.longitudeDeg, reference.spicaLahiri, "Spica");
    const own = api.ayanamsha({ star: spica.star, longitudeDeg: 180 }, t);
    close(own.trueDeg, api.ayanamsha(Ayanamsha.TrueChitra, t).trueDeg, "True Chitra");
    const custom = api.ayanamsha({ epochJd: 2451545, valueDeg: 20 }, Time.fromJd(2451545));
    close(custom.meanDeg, 20, "custom", 1e-6);
    const raman = api.ayanamsha({ zeroYear: 397, arcsecPerYear: 50 + 1 / 3 }, t);
    close(raman.trueDeg, api.ayanamsha(Ayanamsha.Raman, t).trueDeg, "Raman", 1e-6);
    const polar = api.ayanamsha({ star: spica.star, polarLongitudeDeg: 180 }, t);
    close(polar.trueDeg, api.ayanamsha(Ayanamsha.SuryaSiddhantaChitra, t).trueDeg, "polar");
    assert.ok(eph.altitudeAzimuth(spica.star, kathmandu, t).altitudeDeg <= 90);
    assert.ok(eph.riseSet(spica.star, kathmandu, t, t.addDays(2)).length >= 7);
    const later = t.addDays(730);
    assert.ok(Array.isArray(eph.occultations(spica.star, t, later)));
    assert.ok(eph.heliacalEvents(Body.Venus, kathmandu, t, later).length > 0);
  });

  test("an asteroid from its orbit", () => {
    const t = Time.fromUtc({ year: 2026 });
    const o = eph.orbit(Body.Ceres, t);
    const ceres = eph.smallBody(
      {
        epochJd: t.toJd(api.TimeScale.Tdb),
        perihelionDistanceAu: o.perihelionDistanceAu,
        eccentricity: o.eccentricity,
        inclinationDeg: o.inclinationDeg,
        nodeDeg: o.nodeDeg,
        argPerihelionDeg: o.argPerihelionDeg,
        perihelionTimeJd: o.perihelionTimeJdTdb,
      },
      t,
      t.addDays(100),
    );
    const later = t.addDays(60);
    const [a, b] = [eph.smallBodyPosition(ceres, later), eph.position(Body.Ceres, later)];
    close(a.longitudeDeg, b.longitudeDeg, "Ceres", 1e-4);
    close(a.longitudeSpeedDegDay, b.longitudeSpeedDegDay, "speed of Ceres", 1e-4);
    ceres.close();
    assert.throws(() => eph.smallBodyPosition(ceres, later), { code: ErrorCode.Null });
  });

  test("houses, sky and the rest", () => {
    const t = Time.fromUtc({ year: 2026, month: 6, day: 1, hour: 12 });
    const h = eph.houses(kathmandu, t, HouseSystem.Placidus);
    close(api.houseOf(h, h.cuspsDeg[6]), 7, "house 7");
    assert.ok(eph.houseSpeeds(kathmandu, t, HouseSystem.Placidus).ascendantDegDay > 100);
    const p = eph.housePosition(Body.Sun, kathmandu, t, HouseSystem.Placidus);
    assert.ok(p >= 1 && p < 13);
    assert.ok(eph.gauquelinSector(Body.Sun, kathmandu, t) < 37);
    close(eph.siderealTime(t, kathmandu.longitudeDeg), h.armcDeg, "sidereal time", 1e-6);
    assert.ok(Math.abs(eph.equationOfTime(t)) < 1000);
    assert.ok(eph.appearance(Body.Venus, t).magnitude < -3);
    assert.ok(Number.isNaN(eph.appearance(Body.Venus, t).saturnGlobeMagnitude));
    assert.equal(api.twilight(api.Twilight.Nautical).horizonAltitudeDeg, -12);
    const dusk = api.twilight(api.Twilight.Civil);
    const set = eph.nextRiseSet(Body.Sun, kathmandu, t, RiseSetKind.Set);
    const dark = eph.nextRiseSet(Body.Sun, kathmandu, t, RiseSetKind.Set, dusk);
    const minutes = (dark.time.jd1 - set.time.jd1 + dark.time.jd2 - set.time.jd2) * 1440;
    assert.ok(minutes > 20 && minutes < 35);
    const pole = { latitudeDeg: 89.9, longitudeDeg: 0 };
    assert.throws(() => eph.houses(pole, t, HouseSystem.Placidus), { code: ErrorCode.OutOfRange });
    assert.equal(api.bodyFromName("true node"), Body.TrueNode);
    assert.equal(api.bodyName(Body.MeanNode), "Mean Node");
    assert.equal(api.bodyFromName("apollo"), 20001862);
    assert.equal(api.bodyName(20001862), "Apollo");
    assert.equal(api.houseSystemFromName("koch"), HouseSystem.Koch);
    assert.equal(api.ayanamshaFromName("lahiri"), Ayanamsha.Lahiri);
    assert.match(api.version(), /^\d+\.\d+\.\d+$/);
    const month = [t, t.addDays(31)];
    assert.equal(eph.closestAndFarthest(Body.Moon, Body.Earth, ...month).length, 2);
    assert.ok(eph.nodeCrossings(Body.Moon, ...month).length >= 2);
    assert.ok(eph.latitudeExtremes(Body.Moon, ...month).length >= 2);
    assert.ok(eph.aspects(Body.Moon, Body.Sun, 120, ...month).length >= 1);
    // The great conjunction of 2020 December 21.
    const december = [Time.fromUtc({ year: 2020, month: 12 }), Time.fromUtc({ year: 2021 })];
    const three = [Body.Sun, Body.Jupiter, Body.Saturn];
    eph.prepare(...december);
    assert.throws(() => eph.prepare(december[1], december[0]), { code: ErrorCode.OutOfRange });
    assert.throws(() => eph.prepare(t, t.addDays(501 * 366)), { code: ErrorCode.OutOfRange });
    const [great, ...others] = eph.allAspects(three, [0, 90, 180], ...december);
    assert.deepEqual(others, []);
    assert.deepEqual([great.first, great.second, great.angleDeg], [Body.Jupiter, Body.Saturn, 0]);
    assert.equal(great.at.time.toUtc().day, 21);
    assert.deepEqual(eph.allAspects([], [0], ...december), []);
    assert.deepEqual(eph.allAspects(three, [], ...december), []);
    assert.throws(() => eph.allAspects(three, [181], ...december), { code: ErrorCode.OutOfRange });
    assert.throws(() => eph.allAspects(three, ["90"], ...december), { code: ErrorCode.NotFinite });
    assert.throws(() => eph.allAspects([1.5], [0], ...december), { code: ErrorCode.BadCode });
    assert.ok(eph.longitudeCrossings(Body.Moon, 100, ...month).length >= 1);
    const year = [t, t.addDays(365)];
    const [again] = eph.heliocentricCrossings(Body.Earth, 10, ...year);
    close(eph.heliocentricLongitude(Body.Earth, again.time), 10, "heliocentric", 1e-6);
    const newMoon = eph.moonPhases(...month).find((e) => e.phase === api.MoonPhaseKind.New);
    const crescent = eph.crescent(kathmandu, newMoon.at.time.addDays(1));
    assert.ok(crescent === null || crescent.category <= 5);
    const odeh = eph.crescentOdeh(kathmandu, newMoon.at.time.addDays(1));
    assert.ok(odeh === null || odeh.zone <= 3);
    assert.ok(eph.occultationsAt(Body.Venus, kathmandu, ...year).length >= 0);
    const view = eph.solarEclipseView(kathmandu, t);
    assert.equal(view.kind, EclipseKind.None);
    assert.equal(eph.lunarEclipseView(t).kind, EclipseKind.None);
  });

  test("data, errors and memory", () => {
    const { start, end } = eph.coverage(Body.Mars);
    assert.ok(start.toLocal(0).year <= 1850 && end.toLocal(0).year >= 2149);
    assert.equal(eph.coverage(123456), null);
    const before = Time.fromLocal({ year: 1200 }, 0);
    assert.throws(() => eph.position(Body.Mars, before), { code: ErrorCode.NoCoverage });
    assert.throws(() => eph.position(2000000099, before), { code: ErrorCode.BadCode });
    assert.throws(() => eph.position(Body.Mars, new Time(NaN, 0)), { code: ErrorCode.NotFinite });
    assert.throws(() => Engine.loadBytes(new Uint8Array(10)), { code: ErrorCode.InvalidFile });
    const many = Array(1000).fill(Body.Moon);
    const t = Time.fromUtc({ year: 2026 });
    const all = eph.positions(many, t);
    assert.equal(all.length, 1000);
    assert.deepEqual(all[999], all[0]);
    const fixed = Engine.loadBuiltIn();
    fixed.setFixedDeltaT(100);
    assert.equal(fixed.deltaT(t).seconds, 100);
    fixed.setFixedDeltaT(null);
    assert.deepEqual(fixed.deltaT(t), eph.deltaT(t));
    fixed.setTidalAcceleration(-25.858);
    fixed.close();
    fixed.close();
    assert.throws(() => fixed.position(Body.Mars, t), { code: ErrorCode.Null });
    for (let i = 0; i < 2000; i++) {
      Engine.loadBuiltIn().close();
    }
  });
}
