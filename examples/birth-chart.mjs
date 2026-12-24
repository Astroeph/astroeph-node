// A sidereal (Lahiri) birth chart with sunrise and the next solar eclipse.
import {
  Ayanamsha,
  Body,
  Engine,
  HouseSystem,
  RiseSetKind,
  Time,
  bodyName,
  houseOf,
} from "astroeph-node";

const eph = Engine.loadBuiltIn();
const place = { latitudeDeg: 27.7172, longitudeDeg: 85.324, heightM: 1400 };
// 4 July 1990, 18:45 on a clock in Nepal (UTC+5:45).
const birth = Time.fromLocal({ year: 1990, month: 7, day: 4, hour: 18, minute: 45 }, 5.75);
const sidereal = Ayanamsha.Lahiri;

const houses = eph.houses(place, birth, HouseSystem.Placidus, { sidereal });
console.log("Ascendant", houses.ascendantDeg.toFixed(4));

const bodies = [
  Body.Sun,
  Body.Moon,
  Body.Mercury,
  Body.Venus,
  Body.Mars,
  Body.Jupiter,
  Body.Saturn,
  Body.TrueNode,
];
eph.positions(bodies, birth, { place, sidereal }).forEach((p, i) => {
  const house = Math.floor(houseOf(houses, p.longitudeDeg));
  const retrograde = p.isRetrograde ? "R" : " ";
  console.log(bodyName(bodies[i]).padEnd(10), p.longitudeDeg.toFixed(4), retrograde, "house", house);
});

const rise = eph.nextRiseSet(Body.Sun, place, birth, RiseSetKind.Rise);
console.log("Next sunrise", rise?.time.toLocal(5.75));

const [eclipse] = eph.solarEclipses(birth, birth.addDays(400));
console.log("Next solar eclipse", eclipse.greatest.time.toDate());
