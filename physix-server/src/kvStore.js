// Workers KV persistence for the Cloudflare deployment, with the same
// read/append/find interface as JsonStore. A collection is one JSON array under
// one key. KV is eventually consistent and has no transactions, which is
// acceptable for low-volume content-error reports (one report at a time); it
// is not a general-purpose database.
export class KvStore {
    /** @param {{ get(key: string, type: 'json'): Promise<unknown>, put(key: string, value: string): Promise<void> }} namespace */
    constructor(namespace) {
        this.namespace = namespace;
        this.kind = 'workers-kv';
    }

    async read(collection) {
        const value = await this.namespace.get(collection, 'json');
        return Array.isArray(value) ? value : [];
    }

    async append(collection, record) {
        const records = await this.read(collection);
        records.push(record);
        await this.namespace.put(collection, JSON.stringify(records));
        return record;
    }

    async find(collection, id) {
        const records = await this.read(collection);
        return records.find((record) => record.id === id) ?? null;
    }
}
