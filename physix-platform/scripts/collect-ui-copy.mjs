import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const roots = ['src/App.tsx', 'src/components/lab', 'src/features/catalog', 'src/features/pendulum-workspace/PendulumWorkspace.tsx', 'src/features/worksheet', 'src/features/ai-assistant/AiContextualChatSidebar.tsx', 'src/content/labContent.ts', 'src/content/plannedExperiments.ts', 'src/experiments/simple-pendulum/pendulumGuidedSteps.ts'];
const strings = new Set();
function collect(file) {
    if (fs.statSync(file).isDirectory()) { for (const child of fs.readdirSync(file)) collect(path.join(file, child)); return; }
    if (!/\.tsx?$/.test(file)) return;
    const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    function visit(node) {
        if (ts.isStringLiteral(node) && ts.isJsxAttribute(node.parent) && !['title','aria-label','aria-valuetext','placeholder','alt'].includes(node.parent.name.getText(source))) return;
        if (ts.isJsxText(node) || ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
            const value = node.text.replace(/\s+/g, ' ').trim();
            if (/[A-Za-z]/.test(value) && !/^[a-z0-9@./_:#-]+$/.test(value) && !/^UC\d/.test(value) && !value.includes('className')) strings.add(value);
        }
        ts.forEachChild(node, visit);
    }
    visit(source);
}
roots.forEach(collect);
let copy = [...strings].sort();
if (process.argv.includes('--missing-vi')) {
    const locale = ts.createSourceFile('vi.ts', fs.readFileSync('src/content/vi.ts','utf8'), ts.ScriptTarget.Latest, true);
    const keys = new Set();
    function visit(node) {
        if (ts.isPropertyAssignment(node) && (ts.isStringLiteral(node.name) || ts.isIdentifier(node.name))) keys.add(node.name.text);
        ts.forEachChild(node, visit);
    }
    visit(locale);
    copy = copy.filter(value => /^[A-Z]/.test(value) && value.length > 3 && !keys.has(value));
}
console.log(JSON.stringify(copy, null, 2));
