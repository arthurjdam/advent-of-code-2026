// const manual = `7-8
// 6-9,8
// 1-4,6
// 5-7,6,2
// 9-2,4
// 3-1
// 8-3
// `;
const file = Bun.file('./input-day-6.txt');
const manual = (await file.text());

const graph = manual.split('\n').slice(0, -1).map(row => {
  const [from, to = ''] = row.split('-')
  return [from, to.split(',')] as [string, Array<string>];
});
const adjList = new Map<string, Array<string>>();

for (const [node, nodes] of graph) {
  const value = adjList.get(node) ?? [];
  value.push(...nodes);
  adjList.set(node, value)

  for (const _node of nodes) {
    const _value = adjList.get(_node) ?? [];
    _value.push(node);
    adjList.set(_node, _value);
  }
}

const corner = adjList.entries().find(n => n[1].length === 2)!;

// const corners: Array<string> = [];
// for (const [node, nodes] of adjList.entries()) {
//   if (nodes.length === 2) {
//     corners.push(node);
//   }
// }
//
// console.log({ graph });
// console.log(adjList);
// console.log({ corners })

// function edges(id: string, arr: Array<string> = [], set: Set<string> = new Set()): Array<string> {
//   const next = adjList.get(id)!;
//   set.add(id);
//   // console.log({ id, next, set })
//   for (const node of next) {
//     const _next = adjList.get(node)!;
//     if (set.has(node)) {
//       continue;
//     }
//     console.log({ node, _next });
//     if (_next.length === 2) {
//       console.log('done', node)
//       arr.push(node);
//       return arr;
//     }
//     if (_next.length === 3) {
//       console.log('3 edges', node)
//       arr.push(node);
//       set.add(node);
//       arr.push(...edges(node, arr, set));
//     }
//   }
//   return arr;
// }
//
// function dfs(id: string, arr: Array<string>): Array<string> {
//   arr.push(id);
//
//   for (const node of adjList.get(id)!) {
//     const next = adjList.get(node)!;
//     if (arr.includes(node)) {
//       continue;
//     }
//     if (next.length === 3) {
//       arr.push(...dfs(node, arr));
//     }
//     if (next.length === 2) {
//       arr.push(node);
//       return arr;
//     }
//   }
//
//   return arr;
// }
//
// // const distanceList = new Map<string, number>();
// let queue = [...corners];
// const done = new Set<string>(queue);
//
// while (queue.length > 1) {
//   const next: Array<string> = [];
//   for (const node of queue) {
//     const children = adjList.get(node)!;
//     for (const child of children) {
//       if (done.has(child)) {
//         continue;
//       }
//       next.push(child);
//       done.add(child);
//     }
//   }
//   queue = [...next];
// }
//
// console.log(queue);
//   // while(queue.length)
// // const first = corners[0]!;
// // console.log({ first });
// // const left = dfs(adjList.get(first)![0]!, [first]);
// // const right =dfs(adjList.get(first)![1]!, [first]);
// // console.log({ left, right });
// // console.log(edges(corners[0]!));
// //
// // let nextId = corners[0] as string;
// // while (nextId) {
// //   const step = adjList.get(nextId)!;
// //   if (step.length === 2) {
// //
// //   }
// // }
if (!corner) {
  throw new Error();
}

console.log({ corner });
// const edge = [corner[0]];

function edge(corner: string) {
  let _edge: Array<string> = [corner];
  const visited = new Set<string>(_edge);
  let next: string | undefined = adjList.get(corner)![0]!;

  while (next) {
    _edge.push(next);
    visited.add(next);
    const current: string = next;
    next = undefined;


    for (const child of adjList.get(current)!) {
      if (visited.has(child)) {
        continue;
      }
      const _child = adjList.get(child)!;
      if (_child.length === 2) {
        return [..._edge, child];
      } else if (_child.length === 3) {
        next = child;
        break;
      }
    }
  }

  return _edge;
  // const _next: Array<string> = [];
  // for (const node of next) {
  //   for (const child of adjList.get(node)!) {
  //     const _child = adjList.get(child)!;
  //     if (_child.length === 2) {
  //       // found end
  //     } else if (_child.length === 3) {
  //       _next.push(child);
  //       // found next piece of edge
  //     }
  //   }
  // }
}
const _edge = edge(corner[0]);
const coordinates = new Map<string, [number, number]>();
for (let i = 0; i < _edge.length; ++i) {
  coordinates.set(_edge[i]!, [i, 0]);
}

let row = _edge;
let y = 0;

while (row.length > 0) {
  const nextRow: Array<string> = [];

  for (let x = 0; x < row.length; ++x) {
    const node = row[x]!;
    const children = adjList.get(node)!;
    for (const child of children) {
      if (coordinates.has(child)) {
        continue;
      }
      coordinates.set(child, [x, y + 1]);
      nextRow.push(child);
    }
  }

  row = nextRow;
  ++y;
}
// console.log({ coordinates });

// check all orientations to find the correct one
const orientations: Array<(x: number, y: number) => [number, number]> = [
  (x, y) => [ x,  y],
  (x, y) => [-x,  y],
  (x, y) => [ x, -y],
  (x, y) => [-x, -y],
  (x, y) => [ y,  x],
  (x, y) => [-y,  x],
  (x, y) => [ y, -x],
  (x, y) => [-y, -x],
];
const checks: Array<[string, [number, number]]> = [['1', [47, 30]], ['2', [29, 59]], ['3', [56, 35]]];

function orientation(coordinates: Map<string, [number, number]>, target: string) {
  for (const _orientation of orientations) {
    const _coordinates = new Map<string, [number, number]>();
    for (const [id, coords] of coordinates) {
      _coordinates.set(id, _orientation(coords[0], coords[1]));
    }
    const register = _coordinates.get(checks[0]![0]!)!;
    const offset: [number, number] = [register[0] - checks[0]![1]![0]!, register[1] - checks[0]![1]![1]];
    if (checks.every(([id, coord]) => {
      const _coord = _coordinates.get(id)!;
      return _coord[0] === coord[0] + offset[0] && _coord[1] === coord[1] + offset[1];
    })) {
      const _target = _coordinates.get(target)!;
      return [_target[0] - offset[0], _target[1] - offset[1]];
    }
  }
}

// const _orientation = orientation(coordinates);
console.log(orientation(coordinates, '2026')!.join(','));
// console.log(_orientation.get('2016'));
// console.log(edge(corner[0]));
// const coords = new Map<string, [number, number]>();
// coords.set(corner[0], [0, 0]);
//
// let next = adjList.get(corner[1][0]!);
// const cache = new Set<string>([corner[0]]);
// let index = 0;
// while (next) {
//   coords.set(next[0]!, [++index, 0]);
//   cache.add(next[0]!);
// }
