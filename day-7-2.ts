const commands = (await Bun.file('./input-day-7.txt').text()).split('\n').slice(0, -1);

class Expression {
  constructor(
    public number: [number, number] = [0, 0],
    public unknowns = new Map<string, number>(),
  ) {}

  static point(name: string) {
    return new Expression([0, 0], new Map([[name, 1]]));
  }

  plus(other: Expression) {
    const result = new Expression(
      [this.number[0] + other.number[0], this.number[1] + other.number[1]],
      new Map(this.unknowns),
    );
    for (const [name, amount] of other.unknowns) {
      const total = (result.unknowns.get(name) ?? 0) + amount;
      if (Math.abs(total) < 1e-9) {
        result.unknowns.delete(name); // it cancelled out!
      } else {
        result.unknowns.set(name, total);
      }
    }
    return result;
  }

  times(factor: number) {
    const result = new Expression([this.number[0] * factor, this.number[1] * factor]);
    for (const [name, amount] of this.unknowns) {
      result.unknowns.set(name, amount * factor);
    }
    return result;
  }

  minus(other: Expression) {
    return this.plus(other.times(-1));
  }

  replace(name: string, value: Expression) {
    const amount = this.unknowns.get(name);
    if (amount === undefined) {
      return this;
    }
    const without = new Expression(this.number, new Map(this.unknowns));
    without.unknowns.delete(name);
    return without.plus(value.times(amount));
  }
}

const map = new Map<string, Expression>();
const position = (name: string) => map.get(name) ?? Expression.point(name);

for (const command of commands) {
  const [id = '', is, ..._command] = command.split(' ');

  let mustBeZero: Expression;
  if (_command[0] === 'at') {
    const coords = _command[1]!.split(',').map(n => parseInt(n, 10)) as [number, number];
    mustBeZero = position(id).minus(new Expression(coords)); //              id - coords = 0
  } else if (_command[1] === 'from') {
    const coords = _command[0]!.split(',').map(n => parseInt(n, 10)) as [number, number];
    mustBeZero = position(id).minus(position(_command[2]!)).minus(new Expression(coords)); // id - ref - coords = 0
  } else {
    mustBeZero = position(id).times(2).minus(position(_command[1]!)).minus(position(_command[3]!)); // 2·id - A - B = 0
  }

  const [unknown, amount] = mustBeZero.unknowns.entries().next().value ?? [];
  if (unknown === undefined || amount === undefined) {
    continue;
  }

  const rest = mustBeZero.replace(unknown, new Expression());
  const solution = rest.times(-1 / amount);

  for (const [name, expression] of map) {
    map.set(name, expression.replace(unknown, solution));
  }
  map.set(unknown, solution);
}

const x = position('X');
console.log(x.unknowns.size === 0 ? x.number.map(Math.round).join(',') : `X is still ${x}`);
