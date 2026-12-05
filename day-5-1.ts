function calculate(commands: Array<string>): number {
  let sum = 0;
  for (const command of commands) {
    if (command === '[bksp]') {
      const str = String(sum);
      if (str.length > 1) {
        sum = parseInt(str.slice(0, -1));
      } else {
        sum = 0;
      }
    } else if (command === '[oct]') {
      sum = parseInt(sum.toString(8));
    } else if (command.startsWith('[*')) {
      const a = parseInt(command[2] as string);
      sum *= a;
    } else if (command.startsWith('[/')) {
      const a = parseInt(command[2] as string);
      sum = Math.floor(sum / a);
    } else if (command.includes('->')) {
      const a = command[1] as string;
      const b = command[4] as string;
      const str = String(sum).replaceAll(a, b);
      sum = parseInt(str);
    } else {
      const a = parseInt(command[1] as string);
      if (Number.isNaN(a)) {
        throw new Error(`Invalid command: ${command}`);
      }
      if (sum === 0) {
        sum = a;
      } else {
        sum = parseInt(String(sum) + String(a));
      }
    }
  }
  return sum;
}

// const commands = '[9] [*9] [/2] [1->9] [oct] [bksp]'.split(' ');
const file = Bun.file('./input-day-5.txt');
const commands = (await file.text()).replace('\n', '').split(' ');
console.log(commands);
const options = new Set([0]);
const maxLength = 3;

function backtrack(cmds:Array<string>): void {
  options.add(calculate(cmds));

  if (cmds.length >= maxLength) {
    return;
  }

  for (const command of commands) {
    backtrack([...cmds, command]);
  }
}

backtrack([]);

let sum = 0;
for (const option of options) {
  sum += option;
}
console.log(options);
console.log({ sum });
