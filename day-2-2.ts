const order = 'roygbv';

const file = Bun.file('./input-day-2.txt');
const program = (await file.text()).replace('\n', '').split('');

const frequency = new Map<string, number>();
for (const char of program) {
  const value = (frequency.get(char) ?? 0) + 1;
  frequency.set(char, value);
}

// Always start on a red
let step = 'r';
let dist = 0;

for (let i = 0; i < program.length; ++i) {
  const chars = [...frequency.entries()].filter(n => n[1] > 0).map(n => n[0]);

  let furthest: [string, number] = ['', 0];
  for (const char of chars) {
    const _distance = distance(char, step);
    if (_distance > furthest[1]) {
      furthest = [char, _distance];
    }
  }

  frequency.set(furthest[0], frequency.get(furthest[0])! - 1);
  step = furthest[0];
  dist += furthest[1];
}

console.log(dist);

function distance(a: string, b: string): number {
  const _a = order.indexOf(a);
  const _b = order.indexOf(b);
  if (_a <= _b) {
    return order.length - _b + _a;
  }
  return _a - _b;
}
