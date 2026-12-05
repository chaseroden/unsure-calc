import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../public/style.css', import.meta.url), 'utf8');

function rule(selector) {
    const match = new RegExp(`${selector}\\s*\\{([^}]*)\\}`).exec(css);
    assert.ok(match, `missing CSS rule for ${selector}`);
    return match[1];
}

test('branch labels wrap without widening the histogram layout', () => {
    assert.match(rule('\\.paths\\.labeled \\.path'), /overflow-wrap:\s*anywhere;/);
    assert.match(rule('\\.row'), /min-width:\s*0;/);
    assert.match(rule('\\.row-detail \\.full-mark'), /overflow-wrap:\s*anywhere;/);
    assert.match(rule('\\.row-detail'), /min-width:\s*0;/);
});
