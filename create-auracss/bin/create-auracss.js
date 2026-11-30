#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const readline = require('node:readline/promises');

const templates = {
  html: {
    label: 'Vanilla HTML',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        dependencies: { 'auracss-ui': '^3.2.3' }
      },
      'index.html': `<!doctype html>
<html lang="en" data-aura-theme="dark">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{title}}</title>
    <link rel="stylesheet" href="./node_modules/auracss-ui/dist/aura.css">
    <link rel="stylesheet" href="./styles.css">
  </head>
  <body>
    <main class="aura-container aura-py-8">
      <h1 class="aura-fs-4xl">Welcome to AuraCSS</h1>
      <p class="aura-text-muted">Your project is ready to customize.</p>
      <button class="aura-btn aura-btn-cosmic" type="button" onclick="Aura.toggleTheme()">
        Toggle theme
      </button>
    </main>
    <script src="./node_modules/auracss-ui/dist/aura.js" defer></script>
  </body>
</html>
`,
      'styles.css': '/* Add your project styles here. */\n'
    }
  },
  vite: {
    label: 'Vite',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
        dependencies: { 'auracss-ui': '^3.2.3' },
        devDependencies: { vite: '^6.0.0' }
      },
      'index.html': `<!doctype html>
<html lang="en" data-aura-theme="dark">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{title}}</title>
  </head>
  <body>
    <main id="app" class="aura-container aura-py-8">
      <h1 class="aura-fs-4xl">Welcome to AuraCSS</h1>
      <p class="aura-text-muted">Your Vite project is ready to customize.</p>
      <button class="aura-btn aura-btn-cosmic" type="button" onclick="Aura.toggleTheme()">
        Toggle theme
      </button>
    </main>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
`,
      'src/main.js': `import 'auracss-ui/dist/aura.css';
import 'auracss-ui';
import './style.css';

document.querySelector('#app').dataset.ready = 'true';
`,
      'src/style.css': '/* Add your project styles here. */\n'
    }
  },
  react: {
    label: 'React (Vite)',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
        dependencies: {
          'auracss-ui': '^3.2.3',
          react: '^19.0.0',
          'react-dom': '^19.0.0'
        },
        devDependencies: {
          '@vitejs/plugin-react': '^4.0.0',
          vite: '^6.0.0'
        }
      },
      'index.html': `<!doctype html>
<html lang="en" data-aura-theme="dark">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{title}}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`,
      'vite.config.js': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });
`,
      'src/main.jsx': `import React from 'react';
import { createRoot } from 'react-dom/client';
import 'auracss-ui/dist/aura.css';
import './style.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`,
      'src/App.jsx': `export default function App() {
  return (
    <main className="aura-container aura-py-8">
      <h1 className="aura-fs-4xl">Welcome to AuraCSS</h1>
      <p className="aura-text-muted">Your React project is ready to customize.</p>
    </main>
  );
}
`,
      'src/style.css': '/* Add your project styles here. */\n'
    }
  },
  next: {
    label: 'Next.js (App Router)',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        scripts: { dev: 'next dev', build: 'next build', start: 'next start' },
        dependencies: {
          'auracss-ui': '^3.2.3',
          next: '^15.0.0',
          react: '^19.0.0',
          'react-dom': '^19.0.0'
        },
        devDependencies: { typescript: '^5.0.0', '@types/node': '^20.0.0', '@types/react': '^19.0.0' }
      },
      'app/layout.tsx': `import './globals.css';

export const metadata = {
  title: '{{title}}',
  description: 'A project built with AuraCSS'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-aura-theme="dark">
      <body>{children}</body>
    </html>
  );
}
`,
      'app/page.tsx': `export default function Home() {
  return (
    <main className="aura-container aura-py-8">
      <h1 className="aura-fs-4xl">Welcome to AuraCSS</h1>
      <p className="aura-text-muted">Your Next.js project is ready to customize.</p>
    </main>
  );
}
`,
      'app/globals.css': `@import 'auracss-ui/dist/aura.css';

/* Add your project styles here. */
`,
      'tsconfig.json': {
        compilerOptions: {
          target: 'ES2017',
          lib: ['dom', 'dom.iterable', 'esnext'],
          allowJs: true,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: 'esnext',
          moduleResolution: 'bundler',
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: 'preserve',
          incremental: true,
          plugins: [{ name: 'next' }],
          paths: { '@/*': ['./*'] }
        },
        include: ['next-env.d.ts', '.next/types/**/*.ts', '**/*.ts', '**/*.tsx'],
        exclude: ['node_modules']
      },
      'next-env.d.ts': '/// <reference types="next" />\n/// <reference types="next/image-types/global" />\n\n// NOTE: This file should not be edited\n'
    }
  }
};

function parseArgs(args) {
  const options = { template: null, skipInstall: false, yes: false, projectName: null };
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--skip-install') options.skipInstall = true;
    else if (arg === '--yes' || arg === '-y') options.yes = true;
    else if (arg === '--template' || arg === '-t') {
      options.template = args[index + 1];
      index += 1;
    } else if (arg.startsWith('--template=')) options.template = arg.slice('--template='.length);
    else if (arg.startsWith('-')) throw new Error(`Unknown option: ${arg}`);
    else if (!options.projectName) options.projectName = arg;
    else throw new Error(`Unexpected argument: ${arg}`);
  }
  return options;
}

function printHelp() {
  console.log(`Usage: npm create @sarus1997/auracss@latest [project-directory] [options]

Options:
  -t, --template <name>  Starter: html, vite, react, next
  -y, --yes              Use defaults for prompts
      --skip-install     Do not run npm install
  -h, --help             Show this help
`);
}

async function ask(question, defaultValue, choices, rl) {
  const answer = (await rl.question(`${question}${defaultValue ? ` [${defaultValue}]` : ''}: `)).trim();
  const value = answer || defaultValue;
  if (choices && !choices.includes(value)) {
    throw new Error(`Choose one of: ${choices.join(', ')}`);
  }
  return value;
}

function safeProjectName(projectName) {
  const name = projectName.trim().toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '');
  if (!name || name === '.' || name === '..') throw new Error('Project directory must have a valid name.');
  return name;
}

async function run() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    if (!options.projectName) {
      options.projectName = options.yes ? 'auracss-project' : await ask('Project directory', 'auracss-project', null, rl);
    }

    if (!options.template) {
      if (options.yes) options.template = 'html';
      else {
        console.log('Choose a starter:');
        Object.entries(templates).forEach(([key, template], index) => {
          console.log(`  ${index + 1}. ${template.label} (${key})`);
        });
        const selected = await ask('Starter number', '1', ['1', '2', '3', '4'], rl);
        options.template = Object.keys(templates)[Number(selected) - 1];
      }
    }
    if (!templates[options.template]) {
      throw new Error(`Unknown starter "${options.template}". Choose one of: ${Object.keys(templates).join(', ')}`);
    }

    const projectName = safeProjectName(path.basename(options.projectName));
    const destination = path.resolve(process.cwd(), options.projectName);
    if (fs.existsSync(destination) && fs.readdirSync(destination).length > 0) {
      throw new Error(`Directory is not empty: ${destination}`);
    }

    const files = templates[options.template].files;
    for (const [relativePath, contents] of Object.entries(files)) {
      const target = path.join(destination, relativePath);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      if (typeof contents === 'string') {
        fs.writeFileSync(target, contents.replaceAll('{{name}}', projectName).replaceAll('{{title}}', projectName));
      } else {
        const serialized = JSON.stringify(contents, null, 2)
          .replaceAll('"{{name}}"', JSON.stringify(projectName));
        fs.writeFileSync(target, `${serialized}\n`);
      }
    }

    const shouldInstall = !options.skipInstall && (options.yes || (await ask('Install dependencies now? (Y/n)', 'Y', null, rl)).toLowerCase() !== 'n');
    if (shouldInstall) {
      console.log('\nInstalling dependencies...');
      const result = spawnSync('npm', ['install'], {
        cwd: destination,
        stdio: 'inherit',
        shell: process.platform === 'win32'
      });
      if (result.error) throw result.error;
      if (result.status !== 0) throw new Error(`npm install failed with exit code ${result.status}.`);
    }

    console.log(`\nCreated ${templates[options.template].label} project in ${options.projectName}`);
    if (options.template === 'html') {
      console.log(`\nNext steps:\n  cd ${options.projectName}\n  Open index.html in your browser`);
    } else {
      console.log(`\nNext steps:\n  cd ${options.projectName}\n  npm run dev`);
    }
  } finally {
    rl.close();
  }
}

run().catch(error => {
  console.error(`\nError: ${error.message}`);
  process.exitCode = 1;
});
