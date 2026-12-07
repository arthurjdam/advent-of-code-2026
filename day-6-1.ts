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
