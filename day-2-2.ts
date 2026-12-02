const order = 'roygbv';

const file = Bun.file('./input-day-2.txt');
const program = (await file.text()).replace('\n', '').split('');

const frequency = new Map<string, number>();
for (const char of program) {
  const value = (frequency.get(char) ?? 0) + 1;
  frequency.set(char, value);
}

// Always start on a red
let _steps = ['r'];
// for (const char of program) {
for (let i = 0; i < program.length; ++i) {
  const chars = [...frequency.entries()].filter(n => n[1] > 0).map(n => n[0]);
  const lastChar = _steps[_steps.length - 1]!;

  let furthestChar = '';
  let furthestDistance = 0;
  for (const _char of chars) {
    const d = distance(_char, lastChar);
    if (d > furthestDistance) {
      furthestChar = _char;
      furthestDistance = d;
    }
  }

  frequency.set(furthestChar, frequency.get(furthestChar)! - 1);
  _steps.push(furthestChar);
}

console.log(steps(_steps.slice(1).join('')));

function distance(a: string, b: string): number {
  const _a = order.indexOf(a);
  const _b = order.indexOf(b);
  if (_a <= _b) {
    return (order.length - _b) + _a;
  }
  return _a - _b;
}

function steps(program: string): number {
  let output = 0;
  let index = 0;

  for (const char of program) {
    index = order.indexOf(char);
    const pos = output % order.length;

    let offset = 0;
    if (index <= pos) {
      offset += order.length - pos;
      offset += index;
    } else {
      offset += index - pos;
    }
    output += offset;
  }

  return output;
}
