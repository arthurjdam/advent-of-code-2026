// const commands = `A is at 10606,13707
// B is +17,-161 from A
// C is -91,+60 from D
// E is at 10379,13888
// G is +0,-0 from H
// SHOVEL is between F and C
// F is at 9960,13817
// D is between E and B
// `.split('\n').slice(0, -1);
//
const file = Bun.file('./input-day-7.txt');
const commands = (await file.text()).split('\n').slice(0, -1);

console.log({ commands });

const map = new Map<string, [number, number]>();

let next = [...commands];
let lastLength = next.length + 1;
while (next.length > 0 && next.length !== lastLength) {
  lastLength = next.length;
  next = [];
  for (const command of commands) {
    const [id = '', is, ..._command] = command.split(' ');
    if (_command[0] === 'at') {
      const coords = _command[1]!.split(',').map(n => parseInt(n, 10)) as [number, number];
      map.set(id, coords);
    } else if (_command[1] === 'from' && map.has(_command[2]!)) {
      const coords = _command[0]!.split(',').map(n => parseInt(n, 10)) as [number, number];
      const relative = map.get(_command[2]!)!;
      map.set(id, [relative[0] + coords[0], relative[1] + coords[1]]);
    } else if (_command[0] === 'between' && map.has(_command[1]!) && map.has(_command[3]!)) {
      const A = map.get(_command[1]!)!;
      const B = map.get(_command[3]!)!;
      map.set(id, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]);
    } else {
      next.push(command);
    }
  }

  // console.log({ next });
}

console.log(map);
console.log(map.get('SHOVEL')?.join(','));
