// Atomic JSON file persistence (Decision K4). A record collection is one JSON
// array per file; writes go to a temporary file and are renamed into place so
// a crash never leaves a half-written document.
import { promises as fs } from 'node:fs';
import path from 'node:path';

export class JsonStore {
    constructor(directory) {
        this.directory = directory;
    }

    fileFor(collection) {
        return path.join(this.directory, `${collection}.json`);
    }

    async read(collection) {
        try {
            const text = await fs.readFile(this.fileFor(collection), 'utf8');
            const parsed = JSON.parse(text);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            if (error.code === 'ENOENT') return [];
            throw error;
        }
    }

    async append(collection, record) {
        await fs.mkdir(this.directory, { recursive: true });
        const records = await this.read(collection);
        records.push(record);
        const target = this.fileFor(collection);
        const temporary = `${target}.${process.pid}.${Date.now()}.tmp`;
        await fs.writeFile(temporary, `${JSON.stringify(records, null, 2)}\n`, 'utf8');
        await fs.rename(temporary, target);
        return record;
    }

    async find(collection, id) {
        const records = await this.read(collection);
        return records.find((record) => record.id === id) ?? null;
    }
}
