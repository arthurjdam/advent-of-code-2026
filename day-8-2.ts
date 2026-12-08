const file = Bun.file('./input-day-8.txt');
const input = (await file.text()).split('\n');

const seed = input[0]?.split(': ')[1] ?? '';
const start = (parseInt(input[1]?.split(': ')[1] ?? '', 10));
const length = parseInt(input[2]?.split(': ')[1] ?? '', 10);

const target = start + 100000000000000 - 1;

let n = 1;
let blockStart = seed.length;
while (blockStart + n <= target) {
  blockStart += n++;
}

let str = seed;
for (let i = 0; str.length < 2 * n + length; i++) {
  str += str.slice(i, 2 * i + 1).split('').toReversed().join('');
}

let out = '';
for (let p = target; p < target + length; p++) {
  if (p >= blockStart + n) {
    blockStart += n++;
  }
  out += str[2 * n - 2 - (p - blockStart)];
}
console.log({ out });
