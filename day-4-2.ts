const file = Bun.file('./input-day-4.txt');
const pattern = (await file.text()).split('\n').slice(0, -1).join('').split('');

function matches(p: number, arr: Array<string>) {
  const slots = new Array(p).fill(null);

  for (let i = 0; i < arr.length; ++i) {
    const char = arr[i];
    const slot = i % p;
    if (char !== '?') {
      if (slots[slot] == null) {
        slots[slot] = char;
      } else if (slots[slot] !== char) {
        return false;
      }
    }
  }

  return true;
}

for (let i = 1; i <= pattern.length; ++i) {
  if (matches(i, pattern)) {
    console.log(i);
    break;
  }
}
