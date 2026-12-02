const order = 'roygbv';

const file = Bun.file('./input-day-2.txt');
const program = (await file.text()).replace('\n', '').split('');

let steps = 0;
let index = 0;

for (const char of program) {
  index = order.indexOf(char);
  const pos = steps % order.length;

  let offset = 0;
  if (index <= pos) {
    offset += order.length - pos;
    offset += index;
  } else {
    offset += index - pos;
  }
  steps += offset;
}

console.log(steps);
