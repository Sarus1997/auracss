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

      const pagePath = template === 'react'
        ? 'src/App.jsx'
        : template === 'next'
          ? 'app/page.tsx'
          : 'index.html';
      const stylePath = template === 'html'
        ? 'styles.css'
        : template === 'next'
          ? 'app/globals.css'
          : 'src/style.css';
      const page = fs.readFileSync(path.join(projectDir, pagePath), 'utf8');
      const styles = fs.readFileSync(path.join(projectDir, stylePath), 'utf8');
      assert.match(page, /Build with/);
      assert.match(page, /starter-preview/);
      assert.match(styles, /starter-hero/);
      assert.match(styles, /prefers-reduced-motion/);
      if (template === 'vite') assert.match(page, /Vite \+ AuraCSS/);

      if (template === 'next') {
        assert.match(page, /Next\.js \+ AuraCSS/);
        const themeToggle = fs.readFileSync(path.join(projectDir, 'app/ThemeToggle.tsx'), 'utf8');
        assert.match(themeToggle, /localStorage\.setItem/);
      } else {
        assert.match(page, /Aura\.toggleTheme\(\)/);
      }
      if (template === 'react') assert.match(page, /React \+ AuraCSS/);
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('generates framework starters with formatting config and framework-specific setup', () => {
  const expectedFiles = {
    vue: 'src/App.vue',
    nuxt: 'pages/index.vue',
    angular: 'src/app/app.component.ts',
    svelte: 'src/routes/+page.svelte',
    lit: 'src/aura-app.js',
    astro: 'src/pages/index.astro',
    solid: 'src/App.jsx'
  };
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'create-auracss-'));
  try {
    for (const [template, appFile] of Object.entries(expectedFiles)) {
      const projectDir = path.join(tempDir, template);
      const result = spawnSync(process.execPath, [cli, projectDir, '--template', template, '--skip-install'], {
        encoding: 'utf8'
      });
      assert.equal(result.status, 0, result.stderr);

      const packageJson = JSON.parse(fs.readFileSync(path.join(projectDir, 'package.json'), 'utf8'));
      const prettierConfig = JSON.parse(fs.readFileSync(path.join(projectDir, '.prettierrc'), 'utf8'));
      assert.ok(packageJson.dependencies['auracss-ui']);
      assert.ok(packageJson.devDependencies.prettier);
      assert.equal(prettierConfig.singleQuote, true);
      assert.equal(
        fs.readFileSync(path.join(projectDir, '.prettierignore'), 'utf8'),
        'node_modules\n.next\n.env*.local\n*.tsbuildinfo\n'
      );
      assert.equal(fs.readFileSync(path.join(projectDir, 'types.d.ts'), 'utf8'), 'declare module "*.css";\n');
      assert.ok(fs.existsSync(path.join(projectDir, appFile)));
      const app = fs.readFileSync(path.join(projectDir, appFile), 'utf8');
      assert.match(app, new RegExp(template === 'svelte' ? 'SVELTEKIT' : template.toUpperCase()));

      if (template === 'angular') {
        const angularConfig = JSON.parse(fs.readFileSync(path.join(projectDir, 'angular.json'), 'utf8'));
        assert.ok(angularConfig.projects[template]);
      }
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
