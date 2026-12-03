// const grid = `#####
// #####
// #####
// #####
// #####`.split('\n').map(row => row.split(''));

const file = Bun.file('./input-day-3.txt');
const grid = (await file.text()).split('\n').slice(0, -1).map(row => row.split(''));

let squares = 0;
for (let y = 0; y < grid.length; ++y) {
  if (!grid[0]) {
    continue;
  }
  for (let x = 0; x < grid[0].length; ++x) {
    const cell = grid[y]![x];
    if (cell === '#') {
      const max = Math.min(grid[0]!.length - x, grid.length - y);
      if (max <= 0) {
        continue;
      }
      for (let i = 1; i < max; ++i) {
        if (grid[y + i]![x] === '#' && grid[y]![x + i] === '#' && grid[y + i]![x + i] === '#') {
          squares++;
        }
      }
    }
  }
}

console.log(squares);
