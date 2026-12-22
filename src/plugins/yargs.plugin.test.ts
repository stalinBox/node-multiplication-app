
import { describe, expect, test, afterEach, jest } from '@jest/globals';
const runCommand = async (args: string[]) => {
    process.argv = [...process.argv, ...args];
    const { yargsPlugin } = await import('./yargs.plugin');
    return yargsPlugin;
}

describe('Test args.plugin.ts', () => {
    test('Should return default values', async () => {
        const yargsPlugin = await runCommand(['b', 'l', '10', '-s']);
        expect(yargsPlugin).toEqual(expect.objectContaining({
            b: 5,
            l: 10,
            s: false,
        }));
    });
});