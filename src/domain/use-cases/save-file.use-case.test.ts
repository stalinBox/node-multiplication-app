import { describe, expect, test, beforeEach, afterEach } from '@jest/globals';
import { SaveFile } from './save-file.use-case';
import fs from 'fs';

describe('SaveFileUseCase', () => {

    const customOptions = {
        fileContent: 'custom test content',
        fileDestination: 'custom-output/file-destination',
        fileName: 'testfilecustom'
    }

    afterEach(() => {
        const outputFolderPathExists = fs.existsSync('outputs');
        if (outputFolderPathExists) fs.rmSync('outputs', { recursive: true });

        const customOptionsExists = fs.existsSync(customOptions.fileDestination);
        if (customOptionsExists) fs.rmSync(customOptions.fileDestination, { recursive: true });
    });

    test('Should save file with default values', () => {
        const saveFile = new SaveFile();
        const filePath = 'outputs/table.txt';
        const options = {
            fileContent: 'test content'
        }
        const result = saveFile.execute(options);
        const fileExists = fs.existsSync(filePath);
        const fileContent = fs.readFileSync(filePath, { encoding: 'utf-8' });

        expect(result).toBe(true);
        expect(fileExists).toBe(true);
        expect(fileContent).toBe(options.fileContent);
    });


    test('Should save file with custom values', () => {
        const saveFile = new SaveFile();
        const filePath = `${customOptions.fileDestination}/${customOptions.fileName}.txt`;
        const result = saveFile.execute(customOptions);
        const fileExists = fs.existsSync(filePath);
        const fileContent = fs.readFileSync(filePath, { encoding: 'utf-8' });

        expect(result).toBe(true);
        expect(fileExists).toBe(true);
        expect(fileContent).toBe(customOptions.fileContent);


    });


})