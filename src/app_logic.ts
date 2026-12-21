import fs from 'fs';
import { yargsPlugin } from './plugins/yargs.plugin';

const { b: base, l: limit, s: show } = yargsPlugin;

let outputMessage = '';
// const base = 5;
const headerMessage = ` 
==========================
Multiplication Table ${base} 
==========================
`;
for (let i = 1; i <= limit; i++) {
    const result = base * i;
    outputMessage += `${base} x ${i} = ${result}\n`;
}
if (show) {
    console.log(headerMessage + outputMessage);
}

const outputDir = './outputs';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(`${outputDir}/table-${base}.txt`, headerMessage + outputMessage, 'utf-8');
console.log('File created');