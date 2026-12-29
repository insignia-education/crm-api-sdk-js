#!/usr/bin/env node
/**
 * Coverage of the lines a pull request changed — the same script as zaarpa.com's scripts/pr-coverage.mjs.
 *
 *     node scripts/pr-coverage.mjs <base-ref> <coverage-final.json> [--sha SHA] [--min 100]
 *
 * Prints a markdown block (between the markers below) for the PR description. Only lines the PR added or modified under
 * src/ (.js/.jsx) are counted, and only executable ones (lines where a statement starts, per Jest's istanbul-format
 * report: comments, blank lines, imports and plain JSX markup are not). A line counts as covered when every statement
 * starting on it ran. A changed file the report does not know is listed as not measured rather than counted as 0%.
 * With --min 100 it fails when any of those lines did not run, or the report does not know a changed file.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const START = '<!-- pr-coverage:start -->';
const END = '<!-- pr-coverage:end -->';

/** { 'src/x.jsx': Set(line numbers added or modified) } from `git diff -U0`. */
const changedLines = (base) => {
    const diff = execFileSync('git', ['diff', '-U0', '--no-color', '--diff-filter=AM', base, 'HEAD', '--', 'src'], { encoding: 'utf8' });
    const files = {};
    let current = null;
    for (const line of diff.split('\n')) {
        if (line.startsWith('+++ ')) {
            const path = line.slice(4).trim();
            current = path.startsWith('b/') && /\.(js|jsx)$/.test(path) ? path.slice(2) : null;
            if (current) files[current] ??= new Set();
        } else if (line.startsWith('@@') && current) {
            const m = line.match(/^@@ -\S+ \+(\d+)(?:,(\d+))? @@/);
            const start = Number(m[1]);
            const count = m[2] !== undefined ? Number(m[2]) : 1;
            for (let n = start; n < start + count; n++) files[current].add(n);
        }
    }
    return Object.fromEntries(Object.entries(files).filter(([, lines]) => lines.size));
};

/** { line: covered? } for executable lines of one file entry of coverage-final.json. */
const executableLines = (entry) => {
    const lines = {};
    for (const [id, stmt] of Object.entries(entry.statementMap)) {
        const n = stmt.start.line;
        lines[n] = (lines[n] ?? true) && entry.s[id] > 0;
    }
    return lines;
};

const find = (report, rel) => report[resolve(rel)] ?? Object.entries(report).find(([name]) => name.endsWith(`/${rel}`))?.[1] ?? null;

const ranges = (numbers) => {
    const out = [];
    for (const n of [...numbers].sort((a, b) => a - b)) {
        if (out.length && n === out.at(-1)[1] + 1) out.at(-1)[1] = n; else out.push([n, n]);
    }
    return out.map(([a, b]) => (a === b ? `${a}` : `${a}-${b}`)).join(', ');
};

const pct = (c, t) => `${Math.round((100 * c) / t)}%`;

const render = (base, json, sha) => {
    if (!existsSync(json)) {
        return [START, '### Coverage of this change', '', 'Nothing was measured: the test run ended before it wrote its report.', END].join('\n');
    }
    const changed = changedLines(base);
    const report = JSON.parse(readFileSync(json, 'utf8'));
    const rows = [];
    const notMeasured = [];
    let coveredAll = 0;
    let totalAll = 0;
    for (const rel of Object.keys(changed).sort()) {
        const entry = find(report, rel);
        if (!entry) { notMeasured.push(rel); continue; }
        const lines = executableLines(entry);
        const executable = [...changed[rel]].filter((n) => n in lines);
        if (!executable.length) continue;
        const missing = executable.filter((n) => !lines[n]);
        const covered = executable.length - missing.length;
        coveredAll += covered;
        totalAll += executable.length;
        rows.push({ rel, covered, total: executable.length, missing: ranges(missing) });
    }

    const out = [START, '### Coverage of this change', ''];
    if (totalAll === 0 && !notMeasured.length) {
        out.push('No executable code under `src` changed, so there is nothing to measure.');
    } else {
        if (totalAll) {
            out.push(`**${pct(coveredAll, totalAll)}** of the changed executable lines are covered (${coveredAll} of ${totalAll}).`, '',
                '| File | Covered | Lines not covered |', '|---|---|---|');
            rows.sort((a, b) => a.covered / a.total - b.covered / b.total)
                .forEach((r) => out.push(`| \`${r.rel}\` | ${pct(r.covered, r.total)} (${r.covered}/${r.total}) | ${r.missing || '—'} |`));
        }
        if (notMeasured.length) out.push('', `Not measured (no report entry): ${notMeasured.map((f) => `\`${f}\``).join(', ')}`);
    }
    out.push('', `_Measured on the unit tests${sha ? `, at ${sha.slice(0, 7)}` : ''}._`, END);
    return out.join('\n');
};

/** How many changed executable lines no test ran. A changed file the report does not have counts whole. */
const uncovered = (base, json) => {
    const report = existsSync(json) ? JSON.parse(readFileSync(json, 'utf8')) : {};
    return Object.entries(changedLines(base)).reduce((count, [rel, changed]) => {
        const entry = find(report, rel);
        const lines = entry && executableLines(entry);
        return count + [...changed].filter((n) => !lines || lines[n] === false).length;
    }, 0);
};

const args = process.argv.slice(2);
const shaAt = args.indexOf('--sha');
const sha = shaAt >= 0 ? args[shaAt + 1] : '';
const positional = args.filter((a, i) => !a.startsWith('--') && !['--sha', '--min'].includes(args[i - 1]));
if (positional.length !== 2) {
    console.error('usage: node scripts/pr-coverage.mjs <base-ref> <coverage-final.json> [--sha SHA]');
    process.exit(1);
}
console.log(render(positional[0], positional[1], sha));
if (args.includes('--min') && uncovered(positional[0], positional[1]) > 0) {
    console.error('Changed lines are not fully covered.');
    process.exit(1);
}
