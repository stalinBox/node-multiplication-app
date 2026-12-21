import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

export const yargsPlugin = yargs(hideBin(process.argv))
    .option('base', {
        alias: 'b',
        describe: 'Base number for the multiplication table',
        type: 'number',
        demandOption: true,
    }).option('l', {
        alias: 'limit',
        describe: 'Limit for the multiplication table',
        type: 'number',
        default: 10,
    }).option('s', {
        alias: 'show',
        describe: 'Show the multiplication table in console',
        type: 'boolean',
        default: false,
    }).check((argv, otions) => {
        if (argv.base < 1)
            throw new Error('BERROR: Base must be a number');
        return true;
    })
    .parseSync();