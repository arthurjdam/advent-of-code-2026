// const grid = `#######
// #######
// #######
// #######
// #######
// #######
// #######`.split('\n').map(row => row.split(''));

const file = Bun.file('./input-day-3.txt');
const grid = (await file.text()).split('\n').slice(0, -1).map(row => row.split(''));

let squares = 0;
for (let y = 0; y < grid.length; ++y) {
  if (!grid[0]) {
    continue;
  }
  for (let x = 0; x < grid[0].length; ++x) {
    const tl = grid[y]![x];
    if (tl === '#') {
      const max = Math.min(grid[0]!.length - x, grid.length - y);
      if (max <= 0) {
        continue;
      }

      for (let r = 0; r <= x; ++r) {
        for (let i = 1; i < max; ++i) {
          const _tr: [number, number] = [y + r, x + i];
          const _bl: [number, number] = [y + i, x - r];
          const _br: [number, number] = [y + i + r, x + i - r];
          const bl = grid[_bl[0]]?.[_bl[1]];
          const tr = grid[_tr[0]]?.[_tr[1]];
          const br = grid[_br[0]]?.[_br[1]];

          if (bl && tr && br && bl === '#' && tr === '#' && br === '#') {
            squares++;
          }
        }
      }
    }
  }
}

console.log(squares);
