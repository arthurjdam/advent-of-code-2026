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

const corners: Array<string> = [];
for (const [node, nodes] of adjList.entries()) {
  if (nodes.length === 2) {
    corners.push(node);
  }
}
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
function dfs(id: string, arr: Array<string>): Array<string> {
  arr.push(id);

  for (const node of adjList.get(id)!) {
    const next = adjList.get(node)!;
    if (arr.includes(node)) {
      continue;
    }
    if (next.length === 3) {
      arr.push(...dfs(node, arr));
    }
    if (next.length === 2) {
      arr.push(node);
      return arr;
    }
  }

  return arr;
}

// const distanceList = new Map<string, number>();
let queue = [...corners];
const done = new Set<string>(queue);

while (queue.length > 1) {
  const next: Array<string> = [];
  for (const node of queue) {
    const children = adjList.get(node)!;
    for (const child of children) {
      if (done.has(child)) {
        continue;
      }
      next.push(child);
      done.add(child);
    }
  }
  queue = [...next];
}

console.log(queue);
  // while(queue.length)
// const first = corners[0]!;
// console.log({ first });
// const left = dfs(adjList.get(first)![0]!, [first]);
// const right =dfs(adjList.get(first)![1]!, [first]);
// console.log({ left, right });
// console.log(edges(corners[0]!));
//
// let nextId = corners[0] as string;
// while (nextId) {
//   const step = adjList.get(nextId)!;
//   if (step.length === 2) {
//
//   }
// }
