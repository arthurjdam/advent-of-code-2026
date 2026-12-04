const colors = ['r', 'o', 'y', 'g', 'b', 'v'];

// const patterns = `rgbrgbrgbr
// ?rv
// o??v???y
// ??bg?v??
// ??b?????
// ???
// `.split('\n').slice(0, -1);
const file = Bun.file('./input-day-4.txt');
const patterns = (await file.text()).split('\n').slice(0, -1);

let sum = 0;

function matches(pattern: Array<string>, arr: Array<string>) {
  for (let i = 0; i < arr.length; ++i) {
    if (arr[i] === '?' || arr[i] === pattern[i % pattern.length]) {
      continue;
    } else {
      return false;
    }
  }
  return true;
}

for (const line of patterns) {
  const chars = line.split('');

  function backtrack(arr: Array<string>): number {
    if (arr.length > 0 && matches(arr, chars)) {
      return arr.length;
    }
    const next = chars[arr.length];
    if (next === '?') {
      const found = [];
      for (const color of colors) {
        const nextArr = [...arr, color];
        found.push(backtrack(nextArr));
      }
      if (found.length > 0) {
        return Math.min(...found);
      }
    } else if (arr.length < chars.length) {
      const found = backtrack([...arr, next] as Array<string>);
      if (found) {
        return found;
      }
    }
    return 0;
  }

  const total = backtrack([]);
  sum += total;
}
console.log(sum);
