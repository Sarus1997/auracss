'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const test = require('node:test');

const cli = path.resolve(__dirname, '../bin/create-auracss.js');

test('generates each starter without installing dependencies', () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'create-auracss-'));
  try {
    for (const template of ['html', 'vite', 'react', 'next']) {
      const projectDir = path.join(tempDir, template);
      const result = spawnSync(process.execPath, [cli, projectDir, '--template', template, '--skip-install'], {
        encoding: 'utf8'
      });
      assert.equal(result.status, 0, result.stderr);

      const packageJson = JSON.parse(fs.readFileSync(path.join(projectDir, 'package.json'), 'utf8'));
      assert.equal(packageJson.name, template);
      assert.ok(packageJson.dependencies['auracss-ui']);
      assert.ok(fs.existsSync(path.join(projectDir, template === 'next' ? 'app/globals.css' : 'index.html')));
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('does not overwrite a non-empty project directory', () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'create-auracss-'));
  try {
    const projectDir = path.join(tempDir, 'existing');
    fs.mkdirSync(projectDir);
    fs.writeFileSync(path.join(projectDir, 'keep.txt'), 'keep');

    const result = spawnSync(process.execPath, [cli, projectDir, '--template', 'html', '--skip-install'], {
      encoding: 'utf8'
    });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Directory is not empty/);
    assert.equal(fs.readFileSync(path.join(projectDir, 'keep.txt'), 'utf8'), 'keep');
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
