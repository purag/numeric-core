const words = [
  'PIGS', 'SAND', 'MAIL', 'DATE', 'HEAD',
  'CLAM', 'PEAK', 'HEAT', 'JOYA', 'WELL',
  'TOAD', 'CARD', 'WILL', 'TAPE', 'LEGS',
  'TREE', 'ROAD', 'MAID', 'SLAB', 'ROCK',
  'HAND', 'VASE', 'SAFE', 'CLAY', 'TOES',
];

enum Op {DIV, MUL, SUB};
const operations = [Op.DIV, Op.MUL, Op.SUB];

function getOffset(char: string) {
  return char.charCodeAt(0) - 'A'.charCodeAt(0) + 1;
}

function getLetter(offset: number) {
  return String.fromCharCode('A'.charCodeAt(0) + offset - 1);
}

function performOp(op: Op, left: number, right: number) {
  if (op === Op.DIV) return left / right;
  if (op === Op.MUL) return left * right;
  if (op === Op.SUB) return left - right;
}

function opToString(op: Op) {
  if (op === Op.DIV) return '/';
  if (op === Op.MUL) return '*';
  if (op === Op.SUB) return '-';
}

interface Core {
  core: number;
  formula: string;
}

function computeCore(word: string): Core {
  const cores: Core[] = [];
  function recurse(core: number, word: string, ops: Op[], formula: string) {
    if (word.length === 0) {
      if (Number.isInteger(core) && core > 0 && core <= 26) {
        cores.push({core, formula});
      }
    }
    for (let o = 0; o < ops.length; o++) {
      recurse(
        performOp(ops[o], core, getOffset(word[0])),
        word.substring(1),
        ops.toSpliced(o, 1),
        `${formula} ${opToString(ops[o])} ${getOffset(word[0])}`,
      );
    }
  }

  const start = getOffset(word[0]);
  recurse(start, word.substring(1), operations, `+ ${start}`);
  console.log(`"${word}" has ${cores.length} cores:`, cores);
  return cores.sort(({core: coreA}, {core: coreB}) => coreA - coreB)[0];
}

for (const word of words) {
  const core = computeCore(word);
  console.log(getLetter(core.core), core);
}
