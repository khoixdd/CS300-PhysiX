// Checks the dated evidence only. This command does not launch the application.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const baseline = read('audit/baseline.json');
const unit = read('unit.json');
const first = read('system-first.json');
const repeat = read('system-repeat.json');
const runs = read('audit/executions.json');
const cases = read('audit/case-crosswalk.json');
const groups = read('audit/groups.json');
const units = read('audit/use-cases.json');
const features = read('audit/features.json');
const values = Object.values;

for (const report of [unit, first, repeat]) assert.equal(report.commit, baseline.sha);
assert.equal(unit.workingTreeDirty, false);
assert.equal(unit.agents.length, 10);
assert.equal(unit.cases.length, 444);
assert.equal(unit.summary.passed, unit.cases.filter(c => c.result === 'passed').length);
assert.equal(unit.summary.passed, 444);
assert.equal(unit.cases.filter(c => c.agent === 'existing-suite').length, 163);
for (const agent of unit.agents) {
    const executed = unit.cases.filter(c => c.agent === agent.agent && c.file === agent.file);
    assert.equal(executed.length, agent.executed, agent.agent);
    // The unmodified generator counts only typed data rows, omitting three literal tests.
    assert.equal(executed.length - agent.generatedCases, agent.agent === 'ai-adapter-agent' ? 3 : 0);
}
for (const metric of ['statements', 'lines', 'functions', 'branches']) {
    for (const key of ['covered', 'total']) {
        const { frontend, backend, combined } = unit.coverage;
        assert.equal(combined[metric][key], frontend[metric][key] + backend[metric][key]);
    }
}
for (const [level, report] of [['Unit', unit.coverage.combined], ['Client system', repeat.metrics]]) {
    const { covered, total, pct } = report.statements;
    assert.ok(total > 0 && covered <= total && covered / total >= 0.8);
    assert.equal(Number((100 * covered / total).toFixed(2)), pct);
    console.log(level, covered + '/' + total, pct.toFixed(2) + '% statements');
}

assert.equal(first.playwrightExitStatus, 1);
assert.equal(repeat.playwrightExitStatus, 0);
assert.equal(runs['AI-S5'].first, 'Failed');
assert.equal(runs['AI-S5'].verdict, 'Passed');
assert.equal(runs.T34.verdict, 'Skipped');
const playwright = Object.keys(runs).filter(k => /^(T\d+|AI-S\d+)$/.test(k));
assert.equal(playwright.length, 47);
assert.equal(playwright.filter(k => runs[k].verdict === 'Passed').length, 46);
assert.equal(Object.keys(runs).filter(k => /^B\d+$/.test(k) && runs[k].verdict === 'Passed').length, 7);
for (const [id, file] of Object.entries({
    P24: 'P24', P25: 'P25', O22: 'O22', O23: 'O23', O24: 'O24',
    'F34-G': 'guided', 'F34-O': 'open',
})) {
    const observation = read('extra/observations/' + file + '.json');
    assert.equal(observation.sha, baseline.sha);
    assert.equal(observation.status, runs[id].verdict);
    assert.equal(observation.status, id === 'P24' ? 'Failed' : 'Passed');
}
const failure = read('extra/observations/P24.json');
assert.equal(failure.unlock['simple-pendulum'], true);
assert.equal(failure.session.guidedRecords.length, 6);
for (const trial of failure.session.guidedRecords.slice(-2)) {
    assert.ok(Math.abs(trial.releaseAngleRad * 180 / Math.PI - 10) < 0.0001);
}
assert.equal(Object.keys(units).length, 25);
assert.equal(values(units).flat().length, 178);
assert.equal(new Set(values(units).flat()).size, 109);
for (const [id, links] of Object.entries(units)) {
    assert.ok(links.length >= 5 && new Set(links).size === links.length, id);
    for (const key of links) {
        const group = groups[key];
        assert.ok(!group.alias && group.units.includes(id), key);
        assert.ok(['Passed', 'Failed'].includes(group.outcome), key);
    }
}
for (const [key, group] of Object.entries(groups)) {
    if (group.outcome === 'Historical') continue;
    const statuses = group.executions.map(id => runs[id].verdict);
    assert.ok(statuses.length && statuses.every(v => ['Passed', 'Failed'].includes(v)), key);
    assert.equal(group.outcome, statuses.includes('Failed') ? 'Failed' : 'Passed', key);
    for (const [i, id] of group.workbook.entries()) {
        assert.equal(cases[id].row, group.caseRows[i], id);
        assert.ok(cases[id].groups.includes(key), id);
    }
}
assert.equal(Object.keys(cases).length, 129);
assert.ok(values(cases).every(row => row.status === 'Not Run'));
assert.equal(Object.keys(features).length, 43);
for (const [id, feature] of Object.entries(features)) {
    assert.equal(feature.counted, !['F28', 'F29', 'F43'].includes(id));
    if (feature.counted) assert.ok(feature.links.some(k =>
        groups[k].features.includes(id) && ['Passed', 'Failed'].includes(groups[k].outcome)), id);
}
const exercised = values(features).filter(f => f.counted).length;
assert.equal(exercised, 40);
console.log('25 UC units, 178 links, 129 case references, 40/43 features exercised.');
console.log('Evidence reconciled. P24 remains Failed on this build. Human acceptance is pending.');
