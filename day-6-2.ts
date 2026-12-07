const file = Bun.file('./input-day-6.txt');
const manual = (await file.text());

const checks: Array<[string, [number, number]]> = [['1', [47, 30]], ['2', [29, 59]], ['3', [56, 35]]];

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

if (!corner) {
  throw new Error();
}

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

console.log(orientation(coordinates, '2026')!.join(','));
