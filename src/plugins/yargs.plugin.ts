import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

export const yargsPlugin = yargs(hideBin(process.argv))
    .options({
        base: {
            alias: 'b',
            describe: 'Base number for the multiplication table',
            type: 'number',
            demandOption: true,
        },
        limit: {
            alias: 'l',
            describe: 'Limit for the multiplication table',
            type: 'number',
            default: 10,
        },
        show: {
            alias: 's',
            describe: 'Show the multiplication table in console',
            type: 'boolean',
            default: false,
        },
    })
    .check((argv) => {
        if (argv.base < 1) {
            throw new Error('ERROR: Base must be a number greater than 0');
        }

        return true;
    })
    .parseSync();