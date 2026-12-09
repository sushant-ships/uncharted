const fs = require('fs');
const d3 = require('d3-geo');
const topo = require('topojson-client');
const simp = require('topojson-simplify');

const W = 720, H = 640, CX = 500, CY = 250;
const HOME = [-77.04, 38.91];
const R_EARTH = 3958.8;
const R3 = 480; // px for 1500 mi
const scale = R3 / (1500 / R_EARTH);
const proj = d3.geoAzimuthalEquidistant()
  .rotate([-HOME[0], -HOME[1]])
  .scale(scale)
  .translate([CX, CY])
  .clipExtent([[-20, -20], [W + 20, H + 20]]);
const path = d3.geoPath(proj).digits(1);

function load(p) { return JSON.parse(fs.readFileSync(require.resolve(p))); }
let us = load('us-atlas/states-10m.json');
us = simp.presimplify(us);
us = simp.simplify(us, simp.quantile(us, 0.12));
let world = load('world-atlas/land-50m.json');
world = simp.presimplify(world);
world = simp.simplify(world, simp.quantile(world, 0.35));

const land = path(topo.feature(world, world.objects.land)) || '';
const nation = path(topo.merge(us, us.objects.states.geometries)) || '';
const borders = path(topo.mesh(us, us.objects.states, (a, b) => a !== b)) || '';

const cities = [
  ['Philadelphia', -75.16, 39.95], ['Lancaster', -76.31, 40.04], ['Luray', -78.46, 38.67],
  ['Rehoboth Beach', -75.08, 38.72], ['Richmond', -77.44, 37.54], ['Harpers Ferry', -77.73, 39.32],
  ['Pittsburgh', -79.99, 40.44], ['New York', -74.0, 40.71], ['Boston', -71.06, 42.36],
  ['Asheville', -82.55, 35.6], ['Raleigh', -78.64, 35.78], ['Providence', -71.41, 41.82],
  ['Cleveland', -81.69, 41.5], ['Charleston', -79.93, 32.78], ['Finger Lakes', -76.9, 42.6],
  ['Outer Banks', -75.6, 35.9], ['Columbus', -83.0, 39.96], ['Niagara Falls', -79.07, 43.09],
  ['Portland ME', -70.26, 43.66], ['Chicago', -87.63, 41.88], ['Nashville', -86.78, 36.16],
  ['New Orleans', -90.07, 29.95], ['Savannah', -81.1, 32.08], ['Miami', -80.19, 25.76],
  ['Acadia', -68.27, 44.34], ['Austin', -97.74, 30.27], ['Minneapolis', -93.27, 44.98],
  ['St. Louis', -90.2, 38.63], ['Atlanta', -84.39, 33.75], ['Memphis', -90.05, 35.15],
  ['Kansas City', -94.58, 39.1], ['Dallas', -96.8, 32.78], ['Orlando', -81.38, 28.54],
  ['Burlington VT', -73.21, 44.48], ['Key West', -81.78, 24.56], ['Baltimore', -76.61, 39.29], ['Virginia Beach', -75.98, 36.85], ['Ocean City', -75.08, 38.34], ['Charlotte', -80.84, 35.23], ['Louisville', -85.76, 38.25], ['Detroit', -83.05, 42.33], ['Deep Creek Lake', -79.32, 39.51], ['Eureka Springs', -93.74, 36.40], ['Apostle Islands', -90.82, 46.81]
];
const dots = cities.map(([name, lon, lat]) => {
  const mi = d3.geoDistance(HOME, [lon, lat]) * R_EARTH;
  const [x, y] = proj([lon, lat]);
  const ring = mi <= 250 ? 'near' : mi <= 750 ? 'mid' : 'far';
  return { name, mi: Math.round(mi), x: +x.toFixed(1), y: +y.toFixed(1), ring };
}).filter(d => d.mi <= 1500 && d.x > 8 && d.x < W - 8 && d.y > 8 && d.y < H - 8);

const out = { W, H, CX, CY, r: { near: +(250 / R_EARTH * scale).toFixed(1), mid: +(750 / R_EARTH * scale).toFixed(1), far: R3 }, land, nation, borders, dots };
fs.writeFileSync(__dirname + '/map.json', JSON.stringify(out));
console.log('land', land.length, 'nation', nation.length, 'borders', borders.length, 'dots', dots.length);
console.log(dots.map(d => `${d.name}:${d.mi}:${d.ring}`).join(' | '));
