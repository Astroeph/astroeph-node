# AstroEph for Node.js

Positions of the Sun, Moon, planets and asteroids from NASA JPL data, houses,
ayanamshas, rising and setting, eclipses and more. Works offline: the data for
1850–2149 are built in. Written in Rust; TypeScript types included.

Native code for Node.js 20.16 and later. For browsers use `astroeph-wasm`: it has the same functions.

```ts
import { Ayanamsha, Body, Engine, HouseSystem, Time } from "astroeph-node";

const eph = Engine.loadBuiltIn();
const place = { latitudeDeg: 27.7172, longitudeDeg: 85.324 };
const t = Time.fromLocal({ year: 1990, month: 7, day: 4, hour: 18, minute: 45 }, 5.75);

const moon = eph.position(Body.Moon, t, { sidereal: Ayanamsha.Lahiri });
console.log(moon.longitudeDeg, moon.isRetrograde);

const houses = eph.houses(place, t, HouseSystem.Placidus);
console.log(houses.ascendantDeg, houses.cuspsDeg);
```

A complete chart is in [`examples/birth-chart.mjs`](examples/birth-chart.mjs).

## Good to know

- Longitudes are tropical unless you give `sidereal`, and seen from the centre
  of the Earth unless you give `place`.
- For birth times use `Time.fromLocal` with the clock's offset from UTC,
  including daylight saving time. `Time.fromUtc` starts in 1961. Only seconds
  may have a fraction: 18.75 hours is an error.
- Dates before 15 October 1582 are usually written in the Julian calendar: use
  `Time.fromCalendar` and `toCalendar` for them. All other functions mean the
  Gregorian calendar, in every year.
- Searches that find nothing return `null` or an empty list. Everything else
  that goes wrong throws an `AstroEphError` with a `code` (`ErrorCode`).
- Load one `Engine` and keep it. Each worker thread loads its own.
- The first chart in a part of the data takes some milliseconds longer, because
  that part is unpacked then. `eph.prepare(start, end)` does it ahead of time:
  half a second for a century. In a worker thread it does not hold up the main
  thread, which can use the result: all engines of the process with the built-in
  data share what is unpacked.
- `allAspects` finds the aspects between several bodies at once, much faster than
  `aspects` pair by pair.

## Data

- `Engine.loadFile("de441.aeph")` opens a larger data file, or a NASA `.bsp` file.
- `Engine.loadBytes(bytes)` opens one that is already in memory.

## Build

Needs Rust, and the `astroeph` and `astroeph-c` repositories beside this one:

```sh
npm install
npm run build
npm test
```

For a release start the CI run by hand and put the files of all its
`prebuilds-` artifacts into `prebuilds/`: those of the job `linux` also run on
older systems than this computer's.

`src/generated.ts` and the other shared files come from `astroeph-c`; change
them there.

## Author and licence

Written by [Laxman Adhikari](https://github.com/prolaxu).

GNU AGPL v3, or a commercial licence for closed-source products:
[`COMMERCIAL.md`](COMMERCIAL.md). Keep [`NOTICE`](NOTICE) with your app.
