function calculate(_sum: number, command: string): number {
  let sum = _sum;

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
  return sum;
}

// const commands = '[9] [*9] [/2] [1->9] [oct] [bksp]'.split(' ');
const file = Bun.file('./input-day-5.txt');
const commands = (await file.text()).replace('\n', '').split(' ');
const options = new Set<number>();

function backtrack(value: number): void {
  if (value > 9999) {
    return;
  }
  if (options.has(value)) {
    return;
  }
  options.add(value);

  for (const command of commands) {
    const nextValue = calculate(value, command);
    backtrack(nextValue);
  }
}

backtrack(0);

let sum = 0;
for (const option of options) {
  sum += option;
}
console.log(options);
console.log({ sum });
