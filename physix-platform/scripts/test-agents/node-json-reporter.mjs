// node:test reporter that writes one JSON document with every test result.
// Used by scripts/test-agents/run.mjs for the backend unit tests.
export default async function* jsonReporter(source) {
    const tests = [];
    for await (const event of source) {
        if (event.type !== 'test:pass' && event.type !== 'test:fail') continue;
        const { name, file, details, nesting } = event.data;
        if (details?.type === 'suite') continue;
        tests.push({
            file: file ?? null,
            name,
            nesting,
            status: event.type === 'test:pass' ? (event.data.skip || event.data.todo ? 'skipped' : 'passed') : 'failed',
            durationMs: details?.duration_ms ?? null,
            error: event.type === 'test:fail' ? String(details?.error?.cause?.message ?? details?.error?.message ?? 'failed') : null,
        });
    }
    yield JSON.stringify({ tests }, null, 2);
}
