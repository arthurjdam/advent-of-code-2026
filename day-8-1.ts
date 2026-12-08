// const input = `Seed: abcde
// Password start: 60
// Password length: 8
// `.split('\n');
//
const file = Bun.file('./input-day-8.txt');
const input = (await file.text()).split('\n');

const seed = input[0]?.split(': ')[1] ?? '';
const start = parseInt(input[1]?.split(': ')[1] ?? '', 10);
const length = parseInt(input[2]?.split(': ')[1] ?? '', 10);

console.log({ seed, start, length });

let str = seed;
let index = 0;
while (str.length < start + length) {
  const chars = str.slice(index, index + 1 + index);
  str += chars.split('').toReversed().join('');
  index++;
}
console.log(str === 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc');
console.log(str.slice(start - 1, start + length - 1));
