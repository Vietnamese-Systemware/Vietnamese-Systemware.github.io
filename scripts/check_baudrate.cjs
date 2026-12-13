const assert = require('node:assert/strict');
const {calculate} = require('../docs/javascripts/baudrate.js');
// Reference rows: FunctionalSpec v1.00 Table 3-4, 112 MHz system clock.
const base = {sysMHz: 112, apbMHz: 100, os: 16, target: 9600};
const table = [
  [2400, 16, 2916, 2399.73], [2400, 4, 11666, 2399.93],
  [4800, 16, 1457, 4801.10], [4800, 4, 5832, 4800.27],
  [9600, 16, 728, 9602.19], [9600, 4, 2916, 9598.90],
  [19200, 16, 364, 19178.08], [19200, 4, 1457, 19204.39],
  [38400, 16, 181, 38461.54], [38400, 4, 728, 38408.78],
  [76800, 16, 90, 76923.08], [76800, 4, 364, 76712.33],
  [115200, 16, 60, 114754.10], [115200, 4, 242, 115226.34],
];
for (const [target, os, brg, actual] of table) {
  const r = calculate({...base, os, target});
  assert.equal(r.brg, brg, `${target} @ ${os}x`);
  assert.ok(Math.abs(r.actual - actual) < 0.01, `${target} @ ${os}x actual`);
}
assert.equal(calculate(base).cycles, 16 * 729);
assert.equal(calculate({...base, target: 1}).brg, 65535);
assert.equal(calculate({...base, target: 1}).limited, true);
assert.equal(calculate({...base, target: 100000000}).brg, 1);
assert.equal(calculate({...base, target: 100000000}).limited, true);
for (const change of [{sysMHz: NaN}, {target: 0}, {target: -1}, {target: Infinity},
  {os: 8}, {sysMHz: 39}, {sysMHz: 141}, {apbMHz: 0}, {apbMHz: 101}, {sysMHz: 72, apbMHz: 72}]) {
  assert.ok(calculate({...base, ...change}).error, JSON.stringify(change));
}
// Independent exhaustive search checks nearest actual baud, including boundaries.
for (const os of [4, 16]) {
  for (const target of [50, 2400, 4800, 9600, 19200, 38400, 76800, 115200, 921600, 9000000]) {
    const result = calculate({...base, os, target});
    let minimum = Infinity;
    for (let brg = 1; brg <= 65535; brg++) {
      minimum = Math.min(minimum, Math.abs(112000000 / (os * (brg + 1)) - target));
    }
    assert.ok(Math.abs(Math.abs(result.actual - target) - minimum) < 1e-8);
  }
}
console.log('PASS: FunctionalSpec v1.00 Table 3-4, invalid inputs, clock constraint, BRG limits and 20 exhaustive nearest-baud checks.');
