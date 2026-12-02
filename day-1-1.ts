const file = Bun.file('./input-day-1.txt');
const text = await file.text();
const nums = text.split('\n').map(n => parseInt(n.trim()));

const frequency = new Map<number, number>();
for (const num of nums) {
  if (!Number.isInteger(num)) {
    continue;
  }
  const value = (frequency.get(num) ?? 0) + 1;
  frequency.set(num, value);
}

const sorted = [...frequency.entries()].sort((a, b) => b[1] - a[1]);
const firstThree = sorted.slice(0, 3).map(n => n[0]);

console.log('part 1', firstThree.reduce((acc, cur) => acc * cur, 1));

const lastThree = sorted.slice(-3).map(n => n[0]);
console.log(lastThree);
console.log('part 2', lastThree.reduce((acc, cur) => acc * cur, 1));
