#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const readline = require('node:readline/promises');

const starterStyles = `
:root {
  font-family: 'IBM Plex Sans', 'IBM Plex Sans Thai', system-ui, sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

html {
  scroll-behavior: smooth;
}

body {
  min-width: 320px;
  margin: 0;
  font-family: 'IBM Plex Sans', 'IBM Plex Sans Thai', system-ui, sans-serif;
  background:
    radial-gradient(ellipse at 68% 0%, rgba(var(--aura-cosmic-rgb), .16), transparent 34rem),
    var(--aura-bg);
  color: var(--aura-text);
}

::selection {
  color: #fff;
  background: var(--aura-cosmic);
}

.starter-page {
  min-height: 100vh;
  overflow: hidden;
}

.starter-shell {
  width: min(1160px, calc(100% - 48px));
  margin-inline: auto;
}

.starter-skip {
  position: fixed;
  z-index: 20;
  top: 12px;
  left: 12px;
  padding: 12px 16px;
  transform: translateY(calc(-100% - 16px));
  border: 1px solid var(--aura-border);
  border-radius: 10px;
  background: var(--aura-bg);
  color: var(--aura-text);
}

.starter-skip:focus {
  transform: translateY(0);
}

.starter-nav {
  display: flex;
  min-height: 84px;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--aura-border);
}

.starter-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--aura-text);
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -.045em;
  text-decoration: none;
}

.starter-brand-accent {
  color: var(--aura-cyber);
}

.starter-mark {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border: 1px solid rgba(var(--aura-cyber-rgb), .35);
  border-radius: 11px;
  background: rgba(var(--aura-cyber-rgb), .1);
  color: var(--aura-cyber);
}

.starter-mark svg,
.starter-nav svg,
.starter-button svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.starter-nav-links {
  display: flex;
  align-items: center;
  gap: clamp(18px, 3vw, 36px);
}

.starter-nav-links > a {
  color: var(--aura-muted);
  font-size: .88rem;
  text-decoration: none;
  text-underline-offset: .3em;
  transition: color .2s ease;
}

.starter-nav-links > a:hover {
  color: var(--aura-text);
  text-decoration: underline;
}

.starter-theme {
  display: inline-flex;
  min-height: 40px;
  align-items: center;
  gap: 8px;
  padding: 0 13px;
  border: 1px solid var(--aura-border);
  border-radius: 999px;
  background: var(--aura-surface);
  color: var(--aura-text);
  cursor: pointer;
  font: inherit;
  font-size: .8rem;
  transition: border-color .2s ease, background-color .2s ease, transform .2s ease;
}

.starter-theme:hover {
  transform: translateY(-1px);
  border-color: rgba(var(--aura-cyber-rgb), .55);
  background: var(--aura-surface-2);
}

.starter-hero {
  display: grid;
  min-height: 600px;
  grid-template-columns: minmax(0, 1fr) minmax(380px, .92fr);
  align-items: center;
  gap: clamp(48px, 8vw, 112px);
  padding-block: 72px 92px;
}

.starter-copy h1 {
  max-width: 680px;
  margin: 0;
  font-size: clamp(3.25rem, 6.4vw, 5.75rem);
  font-weight: 700;
  letter-spacing: -.065em;
  line-height: 1.02;
  text-wrap: balance;
}

.starter-accent {
  color: var(--aura-cyber);
}

.starter-copy > p {
  max-width: 49ch;
  margin: 28px 0 0;
  color: var(--aura-muted);
  font-size: clamp(1rem, 1.5vw, 1.12rem);
  line-height: 1.8;
}

.starter-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 34px;
}

.starter-button {
  display: inline-flex;
  min-height: 50px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0 19px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: .88rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
}

.starter-button:hover {
  transform: translateY(-2px);
}

.starter-button-primary {
  background: var(--aura-grad-cosmic);
  box-shadow: 0 8px 24px rgba(var(--aura-cosmic-rgb), .24);
  color: #fff;
}

.starter-button-primary:hover {
  box-shadow: 0 12px 30px rgba(var(--aura-cosmic-rgb), .34);
}

.starter-button-secondary {
  border-color: var(--aura-border);
  background: var(--aura-surface);
  color: var(--aura-text);
}

.starter-button-secondary:hover {
  border-color: rgba(var(--aura-cyber-rgb), .45);
}

.starter-proof {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: 30px 0 0;
  color: var(--aura-muted);
  font-size: .78rem;
}

.starter-proof-dot,
.starter-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--aura-emerald);
  box-shadow: 0 0 0 4px rgba(var(--aura-emerald-rgb), .12);
}

.starter-preview {
  position: relative;
  padding: 12px;
  border: 1px solid var(--aura-glass-border);
  border-radius: 24px;
  background: var(--aura-glass-bg);
  box-shadow: 0 28px 72px rgba(0, 0, 0, .28);
}

.starter-preview::before {
  position: absolute;
  z-index: -1;
  inset: 14% -12% -12% 18%;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(var(--aura-violet-rgb), .2), transparent 68%);
  content: '';
  filter: blur(20px);
}

.starter-preview-frame {
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, .09);
  border-radius: 16px;
  background: #0c0e18;
}

.starter-preview-bar {
  display: flex;
  height: 48px;
  align-items: center;
  justify-content: space-between;
  padding-inline: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, .08);
  color: #a7aec7;
  font-size: .68rem;
  letter-spacing: .1em;
}

.starter-preview-lights {
  display: flex;
  gap: 5px;
}

.starter-preview-lights span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #596078;
}

.starter-preview-lights span:first-child {
  background: #fa7e83;
}

.starter-preview-lights span:nth-child(2) {
  background: #f4c568;
}

.starter-preview-lights span:nth-child(3) {
  background: #6bd3a3;
}

.starter-preview-live {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #b6c1d9;
  letter-spacing: .04em;
}

.starter-live-dot {
  width: 6px;
  height: 6px;
}

.starter-preview-scene {
  position: relative;
  display: flex;
  min-height: 352px;
  align-items: flex-end;
  overflow: hidden;
  padding: 30px;
  background:
    linear-gradient(rgba(185, 196, 255, .045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(185, 196, 255, .045) 1px, transparent 1px),
    radial-gradient(ellipse at 78% 28%, rgba(var(--aura-cosmic-rgb), .26), transparent 42%),
    #101321;
  background-size: 28px 28px, 28px 28px, auto, auto;
}

.starter-orb {
  position: absolute;
  top: 14%;
  right: 12%;
  width: clamp(128px, 18vw, 190px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #e6f9ff 0, #a5deff 8%, #8b83f4 34%, #583bb2 62%, #1d2142 76%);
  box-shadow: 0 24px 70px rgba(var(--aura-cosmic-rgb), .36);
  animation: starter-orb-drift 8s ease-in-out infinite;
}

.starter-orbit {
  position: absolute;
  top: 21%;
  right: 3%;
  width: clamp(160px, 23vw, 238px);
  aspect-ratio: 1;
  transform: rotate(-24deg) scaleY(.42);
  border: 1px solid rgba(175, 215, 255, .4);
  border-radius: 50%;
}

.starter-orbit::after {
  position: absolute;
  top: 12%;
  left: 15%;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #c8f4ff;
  box-shadow: 0 0 18px rgba(var(--aura-cyber-rgb), .8);
  content: '';
}

.starter-preview-copy {
  position: relative;
  z-index: 1;
  max-width: 250px;
}

.starter-preview-copy span {
  color: #94dff2;
  font-size: .66rem;
  font-weight: 600;
  letter-spacing: .14em;
}

.starter-preview-copy h2 {
  margin: 10px 0 8px;
  color: #f3f5ff;
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  font-weight: 600;
  letter-spacing: -.055em;
  line-height: 1.08;
}

.starter-preview-copy p {
  margin: 0;
  color: #a7aec7;
  font-size: .82rem;
  line-height: 1.65;
}

.starter-preview-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 18px;
  color: #a7aec7;
  font-size: .7rem;
}

.starter-swatches {
  display: flex;
  gap: 6px;
}

.starter-swatches span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #7173ef;
}

.starter-swatches span:nth-child(2) {
  background: #20bdd0;
}

.starter-swatches span:nth-child(3) {
  background: #68c99f;
}

.starter-features {
  display: grid;
  grid-template-columns: minmax(220px, .8fr) minmax(0, 1.2fr);
  gap: clamp(44px, 8vw, 112px);
  padding-block: 72px 82px;
  border-top: 1px solid var(--aura-border);
}

.starter-features h2 {
  max-width: 380px;
  margin: 0;
  font-size: clamp(1.8rem, 3.4vw, 2.7rem);
  font-weight: 600;
  letter-spacing: -.05em;
  line-height: 1.12;
  text-wrap: balance;
}

.starter-features-intro p {
  max-width: 38ch;
  margin: 18px 0 0;
  color: var(--aura-muted);
  line-height: 1.75;
}

.starter-feature-list {
  border-top: 1px solid var(--aura-border);
}

.starter-feature-row {
  display: grid;
  grid-template-columns: minmax(110px, .55fr) 1fr;
  gap: 22px;
  padding: 20px 0;
  border-bottom: 1px solid var(--aura-border);
}

.starter-feature-row h3 {
  margin: 0;
  color: var(--aura-cyber);
  font-size: .9rem;
  font-weight: 600;
}

.starter-feature-row p {
  max-width: 43ch;
  margin: 0;
  color: var(--aura-muted);
  font-size: .88rem;
  line-height: 1.7;
}

.starter-finish {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 48px;
  padding: clamp(24px, 5vw, 48px);
  border: 1px solid var(--aura-border);
  border-radius: 22px;
  background:
    radial-gradient(ellipse at 100% 0%, rgba(var(--aura-cosmic-rgb), .14), transparent 55%),
    var(--aura-surface);
}

.starter-finish h2 {
  margin: 0;
  font-size: clamp(1.6rem, 3vw, 2.3rem);
  font-weight: 600;
  letter-spacing: -.05em;
}

.starter-finish p {
  max-width: 52ch;
  margin: 10px 0 0;
  color: var(--aura-muted);
  line-height: 1.7;
}

.starter-footer {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding-block: 22px 30px;
  border-top: 1px solid var(--aura-border);
  color: var(--aura-muted);
  font-size: .78rem;
}

.starter-footer p {
  margin: 0;
}

.starter-page a:focus-visible,
.starter-page button:focus-visible {
  outline: 3px solid rgba(var(--aura-cyber-rgb), .75);
  outline-offset: 4px;
}

@keyframes starter-orb-drift {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@media (max-width: 900px) {
  .starter-hero {
    grid-template-columns: minmax(0, 1fr) minmax(300px, .9fr);
    gap: 38px;
  }

  .starter-preview-scene {
    min-height: 310px;
    padding: 22px;
  }
}

@media (max-width: 720px) {
  .starter-shell {
    width: min(100% - 36px, 560px);
  }

  .starter-nav {
    min-height: 72px;
  }

  .starter-nav-links {
    gap: 14px;
  }

  .starter-nav-links > a {
    display: none;
  }

  .starter-theme {
    min-height: 38px;
  }

  .starter-hero {
    min-height: 0;
    grid-template-columns: 1fr;
    gap: 48px;
    padding-block: 74px 64px;
  }

  .starter-copy h1 {
    font-size: clamp(3.1rem, 12vw, 5rem);
  }

  .starter-preview {
    max-width: 520px;
  }

  .starter-orb {
    width: 150px;
  }

  .starter-orbit {
    width: 190px;
  }

  .starter-features {
    grid-template-columns: 1fr;
    gap: 32px;
    padding-block: 56px 64px;
  }

  .starter-finish {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 420px) {
  .starter-shell {
    width: min(100% - 28px, 560px);
  }

  .starter-actions {
    align-items: stretch;
    flex-direction: column;
  }

  .starter-button {
    width: 100%;
  }

  .starter-preview-scene {
    min-height: 290px;
    padding: 18px;
  }

  .starter-preview-copy {
    max-width: 205px;
  }

  .starter-feature-row {
    grid-template-columns: 1fr;
    gap: 7px;
  }

  .starter-footer {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .starter-page *,
  .starter-page *::before,
  .starter-page *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
`;

const starterPageMarkup = `
<div class="starter-page">
  <a class="starter-skip" href="#main-content">Skip to content</a>
  <div class="starter-shell">
    <header class="starter-nav">
      <a class="starter-brand" href="#main-content" aria-label="AuraCSS home">
        <span class="starter-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M12 3.5 14.8 9l5.7 3-5.7 2.8-2.8 5.7-2.8-5.7L3.5 12l5.7-3L12 3.5Z" /></svg>
        </span>
        <span>AURA<span class="starter-brand-accent">CSS</span></span>
      </a>
      <nav class="starter-nav-links" aria-label="Primary navigation">
        <a href="#features">The foundation</a>
        <a href="#start">Make it yours</a>
        <button class="starter-theme" type="button" onclick="Aura.toggleTheme()" aria-label="Toggle color theme">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.3 8.3 0 0 1 8.6 3.8 8.4 8.4 0 1 0 20.2 15.4Z" /></svg>
          <span>Theme</span>
        </button>
      </nav>
    </header>

    <main id="main-content">
      <section class="starter-hero" aria-labelledby="starter-title">
        <div class="starter-copy">
          <h1 id="starter-title">Build with<br /><span class="starter-accent">more atmosphere.</span></h1>
          <p>A thoughtful foundation for interfaces that feel a little different. Shape layouts, add depth, and make the whole thing yours.</p>
          <div class="starter-actions">
            <a class="starter-button starter-button-primary" href="#start">
              Start creating
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
            </a>
            <a class="starter-button starter-button-secondary" href="#features">Explore the system</a>
          </div>
          <p class="starter-proof"><span class="starter-proof-dot" aria-hidden="true"></span> Pure CSS <span aria-hidden="true">/</span> Optional JavaScript <span aria-hidden="true">/</span> Ready to customize</p>
        </div>

        <div class="starter-preview" role="img" aria-label="A preview of an ambient interface built with AuraCSS">
          <div class="starter-preview-frame">
            <div class="starter-preview-bar">
              <span class="starter-preview-lights" aria-hidden="true"><span></span><span></span><span></span></span>
              <span>YOUR CREATIVE SPACE</span>
              <span class="starter-preview-live"><span class="starter-live-dot" aria-hidden="true"></span> LIVE</span>
            </div>
            <div class="starter-preview-scene">
              <span class="starter-orbit" aria-hidden="true"></span>
              <span class="starter-orb" aria-hidden="true"></span>
              <div class="starter-preview-copy">
                <span>SHAPE THE MOMENT</span>
                <h2>Light, shaped<br />around you.</h2>
                <p>Small details. A whole new feeling.</p>
              </div>
            </div>
            <div class="starter-preview-footer">
              <span>Cosmic / Cyan / Emerald</span>
              <span class="starter-swatches" aria-hidden="true"><span></span><span></span><span></span></span>
            </div>
          </div>
        </div>
      </section>

      <section class="starter-features" id="features" aria-labelledby="features-title">
        <div class="starter-features-intro">
          <h2 id="features-title">A useful foundation. A distinct point of view.</h2>
          <p>Start with the essentials, then take the interface somewhere only you can.</p>
        </div>
        <div class="starter-feature-list">
          <article class="starter-feature-row">
            <h3>Layouts</h3>
            <p>A responsive 12-column grid and flexible utilities keep the structure out of your way.</p>
          </article>
          <article class="starter-feature-row">
            <h3>Surfaces</h3>
            <p>Color, light, and layered treatments give everyday components a little more character.</p>
          </article>
          <article class="starter-feature-row">
            <h3>Interactions</h3>
            <p>Add optional browser behaviors when you need them. Keep the rest lean and familiar.</p>
          </article>
        </div>
      </section>

      <section class="starter-finish" id="start" aria-labelledby="finish-title">
        <div>
          <h2 id="finish-title">Your canvas is ready.</h2>
          <p>This starter is yours to change. Keep the pieces you like, replace the rest, and build something that feels like you.</p>
        </div>
        <a class="starter-button starter-button-secondary" href="#main-content">
          Back to the top
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
        </a>
      </section>
    </main>

    <footer class="starter-footer">
      <p>AURA<span class="starter-brand-accent">CSS</span></p>
      <p>Made to be made your own.</p>
    </footer>
  </div>
</div>
`;

const viteStarterPageMarkup = starterPageMarkup
  .replace('Build with<br /><span class="starter-accent">more atmosphere.</span>', 'Build with<br /><span class="starter-accent">Vite + AuraCSS.</span>')
  .replace('A thoughtful foundation for interfaces that feel a little different. Shape layouts, add depth, and make the whole thing yours.', 'A fast Vite setup with AuraCSS styling, ready for instant development and a production build.')
  .replace('YOUR CREATIVE SPACE', 'VITE STARTER')
  .replace('Pure CSS', 'Vite dev server')
  .replace('Optional JavaScript', 'Production build');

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
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap">
  </head>
  <body>
    ${starterPageMarkup}
    <script src="./node_modules/auracss-ui/dist/aura.js" defer></script>
  </body>
</html>
`,
      'styles.css': starterStyles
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
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap">
  </head>
  <body>
    ${viteStarterPageMarkup}
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
`,
      'src/main.js': `import 'auracss-ui/dist/aura.css';
import 'auracss-ui';
import './style.css';
`,
      'src/style.css': starterStyles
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
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap">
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
    <div className="starter-page">
      <a className="starter-skip" href="#main-content">Skip to content</a>
      <div className="starter-shell">
        <header className="starter-nav">
          <a className="starter-brand" href="#main-content" aria-label="AuraCSS home">
            <span className="starter-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 3.5 14.8 9l5.7 3-5.7 2.8-2.8 5.7-2.8-5.7L3.5 12l5.7-3L12 3.5Z" /></svg>
            </span>
            <span>AURA<span className="starter-brand-accent">CSS</span></span>
          </a>
          <nav className="starter-nav-links" aria-label="Primary navigation">
            <a href="#features">The foundation</a>
            <a href="#start">Make it yours</a>
            <button className="starter-theme" type="button" onClick={() => window.Aura.toggleTheme()} aria-label="Toggle color theme">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.3 8.3 0 0 1 8.6 3.8 8.4 8.4 0 1 0 20.2 15.4Z" /></svg>
              <span>Theme</span>
            </button>
          </nav>
        </header>

        <main id="main-content">
          <section className="starter-hero" aria-labelledby="starter-title">
            <div className="starter-copy">
              <h1 id="starter-title">Build with<br /><span className="starter-accent">React + AuraCSS.</span></h1>
              <p>A React + Vite foundation for component-driven interfaces, with AuraCSS styling and a theme toggle ready to customize.</p>
              <div className="starter-actions">
                <a className="starter-button starter-button-primary" href="#start">
                  Start creating
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                </a>
                <a className="starter-button starter-button-secondary" href="#features">Explore the system</a>
              </div>
              <p className="starter-proof"><span className="starter-proof-dot" aria-hidden="true" /> React components <span aria-hidden="true">/</span> Vite-powered <span aria-hidden="true">/</span> Ready to customize</p>
            </div>

            <div className="starter-preview" role="img" aria-label="A preview of an ambient interface built with AuraCSS">
              <div className="starter-preview-frame">
                <div className="starter-preview-bar">
                  <span className="starter-preview-lights" aria-hidden="true"><span /><span /><span /></span>
                  <span>REACT COMPONENTS</span>
                  <span className="starter-preview-live"><span className="starter-live-dot" aria-hidden="true" /> VITE READY</span>
                </div>
                <div className="starter-preview-scene">
                  <span className="starter-orbit" aria-hidden="true" />
                  <span className="starter-orb" aria-hidden="true" />
                  <div className="starter-preview-copy">
                    <span>COMPONENT FIRST</span>
                    <h2>A component<br />for every idea.</h2>
                    <p>Small details. A whole new feeling.</p>
                  </div>
                </div>
                <div className="starter-preview-footer">
                  <span>Cosmic / Cyan / Emerald</span>
                  <span className="starter-swatches" aria-hidden="true"><span /><span /><span /></span>
                </div>
              </div>
            </div>
          </section>

          <section className="starter-features" id="features" aria-labelledby="features-title">
            <div className="starter-features-intro">
              <h2 id="features-title">A familiar React foundation.</h2>
              <p>Compose a responsive interface from components and make the experience your own.</p>
            </div>
            <div className="starter-feature-list">
              <article className="starter-feature-row">
                <h3>React components</h3>
                <p>Build your interface from small, reusable pieces.</p>
              </article>
              <article className="starter-feature-row">
                <h3>Vite workflow</h3>
                <p>Start quickly with a modern development server and production build.</p>
              </article>
              <article className="starter-feature-row">
                <h3>AuraCSS styles</h3>
                <p>Use a responsive design system without giving up React flexibility.</p>
              </article>
            </div>
          </section>

          <section className="starter-finish" id="start" aria-labelledby="finish-title">
            <div>
              <h2 id="finish-title">Your canvas is ready.</h2>
              <p>This starter is yours to change. Keep the pieces you like, replace the rest, and build something that feels like you.</p>
            </div>
            <a className="starter-button starter-button-secondary" href="#main-content">
              Back to the top
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
            </a>
          </section>
        </main>

        <footer className="starter-footer">
          <p>AURA<span className="starter-brand-accent">CSS</span></p>
          <p>Made to be made your own.</p>
        </footer>
      </div>
    </div>
  );
}
`,
      'src/style.css': starterStyles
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
import type { ReactNode } from 'react';

export const metadata = {
  title: '{{title}}',
  description: 'A project built with AuraCSS'
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-aura-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
`,
      'app/page.tsx': `import ThemeToggle from './ThemeToggle';

export default function Home() {
  return (
    <div className="starter-page">
      <a className="starter-skip" href="#main-content">Skip to content</a>
      <div className="starter-shell">
        <header className="starter-nav">
          <a className="starter-brand" href="#main-content" aria-label="AuraCSS home">
            <span className="starter-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 3.5 14.8 9l5.7 3-5.7 2.8-2.8 5.7-2.8-5.7L3.5 12l5.7-3L12 3.5Z" /></svg>
            </span>
            <span>AURA<span className="starter-brand-accent">CSS</span></span>
          </a>
          <nav className="starter-nav-links" aria-label="Primary navigation">
            <a href="#features">The foundation</a>
            <a href="#start">Make it yours</a>
            <ThemeToggle />
          </nav>
        </header>

        <main id="main-content">
          <section className="starter-hero" aria-labelledby="starter-title">
            <div className="starter-copy">
              <h1 id="starter-title">Build with<br /><span className="starter-accent">Next.js + AuraCSS.</span></h1>
              <p>A Next.js App Router foundation with server-rendered pages, client-side interactions, and a responsive AuraCSS design system.</p>
              <div className="starter-actions">
                <a className="starter-button starter-button-primary" href="#start">
                  Start creating
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                </a>
                <a className="starter-button starter-button-secondary" href="#features">Explore the system</a>
              </div>
              <p className="starter-proof"><span className="starter-proof-dot" aria-hidden="true" /> App Router <span aria-hidden="true">/</span> Server + client components <span aria-hidden="true">/</span> Ready to customize</p>
            </div>

            <div className="starter-preview" role="img" aria-label="A preview of an ambient interface built with AuraCSS">
              <div className="starter-preview-frame">
                <div className="starter-preview-bar">
                  <span className="starter-preview-lights" aria-hidden="true"><span /><span /><span /></span>
                  <span>NEXT.JS APP ROUTER</span>
                  <span className="starter-preview-live"><span className="starter-live-dot" aria-hidden="true" /> APP READY</span>
                </div>
                <div className="starter-preview-scene">
                  <span className="starter-orbit" aria-hidden="true" />
                  <span className="starter-orb" aria-hidden="true" />
                  <div className="starter-preview-copy">
                    <span>SERVER TO CLIENT</span>
                    <h2>Start with a page.<br />Grow into an app.</h2>
                    <p>Small details. A whole new feeling.</p>
                  </div>
                </div>
                <div className="starter-preview-footer">
                  <span>Cosmic / Cyan / Emerald</span>
                  <span className="starter-swatches" aria-hidden="true"><span /><span /><span /></span>
                </div>
              </div>
            </div>
          </section>

          <section className="starter-features" id="features" aria-labelledby="features-title">
            <div className="starter-features-intro">
              <h2 id="features-title">A useful Next.js foundation.</h2>
              <p>Use the App Router to build pages and add client interactivity only where it belongs.</p>
            </div>
            <div className="starter-feature-list">
              <article className="starter-feature-row">
                <h3>App Router</h3>
                <p>Organize pages and layouts with Next.js file-based routing.</p>
              </article>
              <article className="starter-feature-row">
                <h3>Server + client</h3>
                <p>Keep the page server-rendered and isolate interactive controls as client components.</p>
              </article>
              <article className="starter-feature-row">
                <h3>AuraCSS styles</h3>
                <p>Give every route a consistent, responsive visual foundation.</p>
              </article>
            </div>
          </section>

          <section className="starter-finish" id="start" aria-labelledby="finish-title">
            <div>
              <h2 id="finish-title">Your canvas is ready.</h2>
              <p>This starter is yours to change. Keep the pieces you like, replace the rest, and build something that feels like you.</p>
            </div>
            <a className="starter-button starter-button-secondary" href="#main-content">
              Back to the top
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
            </a>
          </section>
        </main>

        <footer className="starter-footer">
          <p>AURA<span className="starter-brand-accent">CSS</span></p>
          <p>Made to be made your own.</p>
        </footer>
      </div>
    </div>
  );
}
`,
      'app/ThemeToggle.tsx': `'use client';

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.getAttribute('data-aura-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-aura-theme', theme);
    try {
      window.localStorage.setItem('aura-theme', theme);
    } catch (error) {
      console.warn('AuraCSS could not save the selected theme.', error);
    }
  }

  return (
    <button className="starter-theme" type="button" onClick={toggleTheme} aria-label="Toggle color theme">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.3 8.3 0 0 1 8.6 3.8 8.4 8.4 0 1 0 20.2 15.4Z" /></svg>
      <span>Theme</span>
    </button>
  );
}
`,
      'app/globals.css': `@import 'auracss-ui/dist/aura.css';

${starterStyles}`,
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
  },
  vue: {
    label: 'Vue (Vite)',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
        dependencies: { 'auracss-ui': '^3.2.3', vue: '^3.5.0' },
        devDependencies: { '@vitejs/plugin-vue': '^5.2.0', vite: '^5.4.0' }
      },
      'index.html': `<!doctype html>
<html lang="en" data-aura-theme="dark">
  <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{{title}}</title></head>
  <body><div id="app"></div><script type="module" src="/src/main.js"></script></body>
</html>
`,
      'vite.config.js': `import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({ plugins: [vue()] });
`,
      'src/main.js': `import { createApp } from 'vue';
import 'auracss-ui';
import 'auracss-ui/dist/aura.css';
import './style.css';
import App from './App.vue';

createApp(App).mount('#app');
`,
      'src/App.vue': `<script setup>
function toggleTheme() {
  window.Aura.toggleTheme();
}
</script>

<template>
  <div class="starter-page">
    <div class="starter-shell">
      <header class="starter-nav">
        <a class="starter-brand" href="#main-content">AURA<span class="starter-brand-accent">CSS</span></a>
        <button class="starter-theme" type="button" @click="toggleTheme">Toggle theme</button>
      </header>
      <main id="main-content">
        <section class="starter-hero">
          <div class="starter-copy">
            <p class="starter-proof">VUE + AURACSS</p>
            <h1>Build with<br /><span class="starter-accent">reactive clarity.</span></h1>
            <p>A ready-to-edit Vue app with AuraCSS styling, reusable components, and a reactive-friendly theme toggle.</p>
            <div class="starter-actions">
              <a class="starter-button starter-button-primary" href="https://vuejs.org/guide/introduction.html">Explore Vue</a>
              <a class="starter-button starter-button-secondary" href="https://auracss.dev">Explore AuraCSS</a>
            </div>
          </div>
          <div class="starter-preview"><div class="starter-preview-frame"><div class="starter-preview-bar"><span>VUE COMPONENTS</span><span class="starter-preview-live">READY</span></div><div class="starter-preview-scene"><div class="starter-preview-copy"><span>COMPOSITION API</span><h2>Reactive by<br />nature.</h2><p>Your next interface starts here.</p></div></div><div class="starter-preview-footer"><span>Vue / AuraCSS</span></div></div></div>
        </section>
        <section class="starter-features"><div class="starter-features-intro"><h2>A familiar Vue foundation.</h2><p>Start composing your app with the tools you already know.</p></div><div class="starter-feature-list"><article class="starter-feature-row"><h3>Single-file components</h3><p>Keep template, behavior, and component logic together.</p></article><article class="starter-feature-row"><h3>Reactive UI</h3><p>Use Vue's reactivity to bring your AuraCSS interface to life.</p></article><article class="starter-feature-row"><h3>Ready to grow</h3><p>Add routes, state, and components as your product evolves.</p></article></div></section>
      </main>
      <footer class="starter-footer"><p>VUE <span class="starter-brand-accent">×</span> AURACSS</p><p>Made to be made your own.</p></footer>
    </div>
  </div>
</template>
`,
      'src/style.css': `@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');\n\n${starterStyles}`
    }
  },
  nuxt: {
    label: 'Nuxt',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: { dev: 'nuxt dev', build: 'nuxt build', generate: 'nuxt generate', preview: 'nuxt preview' },
        dependencies: { 'auracss-ui': '^3.2.3', nuxt: '^3.17.0' }
      },
      'nuxt.config.ts': `export default defineNuxtConfig({
  css: ['auracss-ui/dist/aura.css', '~/assets/css/main.css'],
  app: {
    head: {
      title: '{{title}}',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }]
    }
  }
});
`,
      'app.vue': `<template><NuxtPage /></template>
`,
      'assets/css/main.css': starterStyles,
      'pages/index.vue': `<script setup>
function toggleTheme() {
  const root = document.documentElement;
  root.dataset.auraTheme = root.dataset.auraTheme === 'light' ? 'dark' : 'light';
}
</script>

<template>
  <div class="starter-page"><div class="starter-shell">
    <header class="starter-nav"><a class="starter-brand" href="#">NUXT <span class="starter-brand-accent">× AURACSS</span></a><button class="starter-theme" type="button" @click="toggleTheme">Toggle theme</button></header>
    <main>
      <section class="starter-hero"><div class="starter-copy"><p class="starter-proof">NUXT + AURACSS</p><h1>Build with<br /><span class="starter-accent">the full picture.</span></h1><p>A Nuxt-ready AuraCSS foundation for server-rendered pages, routing, and the interactive UI you are ready to build.</p><div class="starter-actions"><a class="starter-button starter-button-primary" href="https://nuxt.com/docs">Explore Nuxt</a><a class="starter-button starter-button-secondary" href="https://auracss.dev">Explore AuraCSS</a></div></div><div class="starter-preview"><div class="starter-preview-frame"><div class="starter-preview-bar"><span>NUXT APPLICATION</span><span class="starter-preview-live">SSR READY</span></div><div class="starter-preview-scene"><div class="starter-preview-copy"><span>SERVER TO SCREEN</span><h2>Fast pages.<br />Rich UI.</h2><p>A foundation that travels.</p></div></div><div class="starter-preview-footer"><span>Nuxt / AuraCSS</span></div></div></div></section>
      <section class="starter-features"><div class="starter-features-intro"><h2>More than a starting page.</h2><p>Build a fast, navigable application on a Nuxt foundation.</p></div><div class="starter-feature-list"><article class="starter-feature-row"><h3>Nuxt routing</h3><p>Pages in this folder become application routes.</p></article><article class="starter-feature-row"><h3>Server ready</h3><p>Start with a framework made for modern rendering.</p></article><article class="starter-feature-row"><h3>AuraCSS UI</h3><p>Bring responsive layouts and polished components to every view.</p></article></div></section>
    </main><footer class="starter-footer"><p>NUXT <span class="starter-brand-accent">×</span> AURACSS</p><p>Made to be made your own.</p></footer>
  </div></div>
</template>
`
    }
  },
  angular: {
    label: 'Angular',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        scripts: { start: 'ng serve', build: 'ng build' },
        dependencies: {
          '@angular/common': '^19.2.0',
          '@angular/compiler': '^19.2.0',
          '@angular/core': '^19.2.0',
          '@angular/platform-browser': '^19.2.0',
          'auracss-ui': '^3.2.3',
          rxjs: '~7.8.0',
          tslib: '^2.8.0',
          'zone.js': '~0.15.0'
        },
        devDependencies: {
          '@angular-devkit/build-angular': '^19.2.0',
          '@angular/cli': '^19.2.0',
          '@angular/compiler-cli': '^19.2.0',
          typescript: '~5.8.0'
        }
      },
      'angular.json': {
        '$schema': './node_modules/@angular/cli/lib/config/schema.json',
        version: 1,
        newProjectRoot: 'projects',
        projects: {
          '{{name}}': {
            projectType: 'application',
            root: '',
            sourceRoot: 'src',
            architect: {
              build: {
                builder: '@angular-devkit/build-angular:application',
                options: {
                  outputPath: 'dist/{{name}}',
                  index: 'src/index.html',
                  browser: 'src/main.ts',
                  polyfills: ['zone.js'],
                  tsConfig: 'tsconfig.app.json',
                  inlineStyleLanguage: 'css',
                  styles: ['src/styles.css']
                },
                configurations: {
                  production: { budgets: [{ type: 'initial', maximumWarning: '500kb', maximumError: '1mb' }], outputHashing: 'all' },
                  development: { optimization: false, extractLicenses: false, sourceMap: true }
                },
                defaultConfiguration: 'production'
              },
              serve: {
                builder: '@angular-devkit/build-angular:dev-server',
                configurations: {
                  production: { buildTarget: '{{name}}:build:production' },
                  development: { buildTarget: '{{name}}:build:development' }
                },
                defaultConfiguration: 'development'
              }
            }
          }
        }
      },
      'src/index.html': `<!doctype html><html lang="en" data-aura-theme="dark"><head><meta charset="utf-8"><title>{{title}}</title><base href="/"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><app-root></app-root></body></html>
`,
      'src/main.ts': `import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent).catch(error => console.error(error));
`,
      'src/app/app.component.ts': `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: \`
    <div class="starter-page"><div class="starter-shell">
      <header class="starter-nav"><a class="starter-brand" href="#">ANGULAR <span class="starter-brand-accent">× AURACSS</span></a><button class="starter-theme" type="button" (click)="toggleTheme()">Toggle theme</button></header>
      <main>
        <section class="starter-hero"><div class="starter-copy"><p class="starter-proof">ANGULAR + AURACSS</p><h1>Build with<br /><span class="starter-accent">strong foundations.</span></h1><p>A polished Angular starting point with standalone components, a structured app shell, and AuraCSS styling.</p><div class="starter-actions"><a class="starter-button starter-button-primary" href="https://angular.dev/overview">Explore Angular</a><a class="starter-button starter-button-secondary" href="https://auracss.dev">Explore AuraCSS</a></div></div><div class="starter-preview"><div class="starter-preview-frame"><div class="starter-preview-bar"><span>ANGULAR COMPONENT</span><span class="starter-preview-live">STANDALONE</span></div><div class="starter-preview-scene"><div class="starter-preview-copy"><span>BUILT TO SCALE</span><h2>Clear structure.<br />Confident UI.</h2><p>Your app, ready to grow.</p></div></div><div class="starter-preview-footer"><span>Angular / AuraCSS</span></div></div></div></section>
        <section class="starter-features"><div class="starter-features-intro"><h2>A dependable Angular start.</h2><p>Begin with a clean component and shape the rest of your application.</p></div><div class="starter-feature-list"><article class="starter-feature-row"><h3>Standalone</h3><p>Start with Angular's standalone component model.</p></article><article class="starter-feature-row"><h3>Typed by default</h3><p>Keep your application maintainable as it grows.</p></article><article class="starter-feature-row"><h3>AuraCSS styles</h3><p>Build responsive views with ready-to-use UI foundations.</p></article></div></section>
      </main><footer class="starter-footer"><p>ANGULAR <span class="starter-brand-accent">×</span> AURACSS</p><p>Made to be made your own.</p></footer>
    </div></div>
  \`,
  styles: []
})
export class AppComponent {
  toggleTheme() {
    const root = document.documentElement;
    root.dataset.auraTheme = root.dataset.auraTheme === 'light' ? 'dark' : 'light';
  }
}
`,
      'src/styles.css': `@import 'auracss-ui/dist/aura.css';\n\n${starterStyles}`,
      'tsconfig.json': {
        compileOnSave: false,
        compilerOptions: {
          baseUrl: './',
          outDir: './dist/out-tsc',
          forceConsistentCasingInFileNames: true,
          strict: true,
          noImplicitOverride: true,
          noPropertyAccessFromIndexSignature: true,
          noImplicitReturns: true,
          noFallthroughCasesInSwitch: true,
          sourceMap: true,
          declaration: false,
          downlevelIteration: true,
          experimentalDecorators: true,
          moduleResolution: 'bundler',
          importHelpers: true,
          target: 'ES2022',
          module: 'preserve',
          useDefineForClassFields: false,
          lib: ['ES2022', 'dom']
        },
        angularCompilerOptions: { enableI18nLegacyMessageIdFormat: false, strictInjectionParameters: true, strictInputAccessModifiers: true, strictTemplates: true }
      },
      'tsconfig.app.json': {
        extends: './tsconfig.json',
        compilerOptions: { outDir: './out-tsc/app', types: [] },
        files: ['src/main.ts'],
        include: ['src/**/*.d.ts']
      }
    }
  },
  svelte: {
    label: 'SvelteKit',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: { dev: 'vite dev', build: 'vite build', preview: 'vite preview', check: 'svelte-check --tsconfig ./jsconfig.json' },
        dependencies: { 'auracss-ui': '^3.2.3' },
        devDependencies: {
          '@sveltejs/adapter-auto': '^6.0.0',
          '@sveltejs/kit': '^2.20.0',
          '@sveltejs/vite-plugin-svelte': '^5.0.0',
          svelte: '^5.0.0',
          'svelte-check': '^4.0.0',
          typescript: '^5.8.0',
          vite: '^6.0.0'
        }
      },
      'svelte.config.js': `import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
  preprocess: vitePreprocess(),
  kit: { adapter: adapter() }
};
`,
      'vite.config.js': `import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [sveltekit()] });
`,
      'src/app.html': `<!doctype html><html lang="en" data-aura-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{{title}}</title>%sveltekit.head%</head><body data-sveltekit-preload-data="hover"><div style="display: contents">%sveltekit.body%</div></body></html>
`,
      'src/routes/+layout.svelte': `<script>
  import 'auracss-ui';
  import 'auracss-ui/dist/aura.css';
  import '../app.css';

  let { children } = $props();
</script>

{@render children()}
`,
      'src/routes/+page.svelte': `<script>
  function toggleTheme() {
    const root = document.documentElement;
    root.dataset.auraTheme = root.dataset.auraTheme === 'light' ? 'dark' : 'light';
  }
</script>

<div class="starter-page"><div class="starter-shell">
  <header class="starter-nav"><a class="starter-brand" href="/">SVELTE <span class="starter-brand-accent">× AURACSS</span></a><button class="starter-theme" type="button" onclick={toggleTheme}>Toggle theme</button></header>
  <main>
    <section class="starter-hero"><div class="starter-copy"><p class="starter-proof">SVELTEKIT + AURACSS</p><h1>Build with<br /><span class="starter-accent">less in the way.</span></h1><p>A SvelteKit starting screen that pairs expressive Svelte components with the responsive AuraCSS design system.</p><div class="starter-actions"><a class="starter-button starter-button-primary" href="https://svelte.dev/docs/kit">Explore SvelteKit</a><a class="starter-button starter-button-secondary" href="https://auracss.dev">Explore AuraCSS</a></div></div><div class="starter-preview"><div class="starter-preview-frame"><div class="starter-preview-bar"><span>SVELTE COMPONENT</span><span class="starter-preview-live">COMPILED</span></div><div class="starter-preview-scene"><div class="starter-preview-copy"><span>COMPILE-TIME MAGIC</span><h2>Less boilerplate.<br />More making.</h2><p>A light start for bold ideas.</p></div></div><div class="starter-preview-footer"><span>SvelteKit / AuraCSS</span></div></div></div></section>
    <section class="starter-features"><div class="starter-features-intro"><h2>A simpler path to a complete app.</h2><p>Start with file-based routes and build the experience you need.</p></div><div class="starter-feature-list"><article class="starter-feature-row"><h3>Svelte components</h3><p>Keep your UI expressive and close to its markup.</p></article><article class="starter-feature-row"><h3>File-based routes</h3><p>Organize pages with SvelteKit's familiar routing model.</p></article><article class="starter-feature-row"><h3>Accessible styles</h3><p>Use AuraCSS utilities and components as your foundation.</p></article></div></section>
  </main><footer class="starter-footer"><p>SVELTE <span class="starter-brand-accent">×</span> AURACSS</p><p>Made to be made your own.</p></footer>
</div></div>
`,
      'src/app.css': starterStyles,
      'jsconfig.json': { extends: './.svelte-kit/tsconfig.json', compilerOptions: { allowJs: true, checkJs: true, esModuleInterop: true, forceConsistentCasingInFileNames: true, resolveJsonModule: true, skipLibCheck: true, sourceMap: true, strict: true, moduleResolution: 'bundler' } }
    }
  },
  lit: {
    label: 'Lit',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
        dependencies: { 'auracss-ui': '^3.2.3', lit: '^3.2.0' },
        devDependencies: { vite: '^6.0.0' }
      },
      'index.html': `<!doctype html><html lang="en" data-aura-theme="dark"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{{title}}</title></head><body><aura-app></aura-app><script type="module" src="/src/main.js"></script></body></html>
`,
      'src/main.js': `import 'auracss-ui';
import 'auracss-ui/dist/aura.css';
import './style.css';
import './aura-app.js';
`,
      'src/aura-app.js': `import { LitElement, html } from 'lit';

class AuraApp extends LitElement {
  createRenderRoot() {
    return this;
  }

  toggleTheme() {
    const root = document.documentElement;
    root.dataset.auraTheme = root.dataset.auraTheme === 'light' ? 'dark' : 'light';
  }

  render() {
    return html\`
      <div class="starter-page"><div class="starter-shell">
        <header class="starter-nav"><a class="starter-brand" href="#">LIT <span class="starter-brand-accent">× AURACSS</span></a><button class="starter-theme" type="button" @click=\${this.toggleTheme}>Toggle theme</button></header>
        <main>
          <section class="starter-hero"><div class="starter-copy"><p class="starter-proof">LIT + AURACSS</p><h1>Build with<br /><span class="starter-accent">web standards.</span></h1><p>A Lit-powered starting point for reusable custom elements, with AuraCSS providing the visual foundation.</p><div class="starter-actions"><a class="starter-button starter-button-primary" href="https://lit.dev/docs/">Explore Lit</a><a class="starter-button starter-button-secondary" href="https://auracss.dev">Explore AuraCSS</a></div></div><div class="starter-preview"><div class="starter-preview-frame"><div class="starter-preview-bar"><span>CUSTOM ELEMENT</span><span class="starter-preview-live">WEB COMPONENT</span></div><div class="starter-preview-scene"><div class="starter-preview-copy"><span>BUILT ON THE PLATFORM</span><h2>Reusable by<br />design.</h2><p>One component. Many places.</p></div></div><div class="starter-preview-footer"><span>Lit / AuraCSS</span></div></div></div></section>
          <section class="starter-features"><div class="starter-features-intro"><h2>A web component foundation.</h2><p>Start composing framework-friendly elements with concise templates.</p></div><div class="starter-feature-list"><article class="starter-feature-row"><h3>Custom elements</h3><p>Build reusable components on native browser standards.</p></article><article class="starter-feature-row"><h3>Reactive updates</h3><p>Use Lit's efficient rendering for interactive interfaces.</p></article><article class="starter-feature-row"><h3>Portable UI</h3><p>Pair encapsulated components with AuraCSS utility styles.</p></article></div></section>
        </main><footer class="starter-footer"><p>LIT <span class="starter-brand-accent">×</span> AURACSS</p><p>Made to be made your own.</p></footer>
      </div></div>
    \`;
  }
}

customElements.define('aura-app', AuraApp);
`,
      'src/style.css': starterStyles
    }
  },
  astro: {
    label: 'Astro',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: { dev: 'astro dev', build: 'astro build', preview: 'astro preview' },
        dependencies: { 'auracss-ui': '^3.2.3', astro: '^5.0.0' }
      },
      'astro.config.mjs': `import { defineConfig } from 'astro/config';

export default defineConfig({});
`,
      'src/styles/global.css': `@import 'auracss-ui/dist/aura.css';\n\n${starterStyles}`,
      'src/pages/index.astro': `---
import '../styles/global.css';
const title = '{{title}}';
---
<!doctype html>
<html lang="en" data-aura-theme="dark">
  <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{title}</title></head>
  <body>
    <div class="starter-page"><div class="starter-shell">
      <header class="starter-nav"><a class="starter-brand" href="#">ASTRO <span class="starter-brand-accent">× AURACSS</span></a><button class="starter-theme" id="theme-toggle" type="button">Toggle theme</button></header>
      <main>
        <section class="starter-hero"><div class="starter-copy"><p class="starter-proof">ASTRO + AURACSS</p><h1>Build with<br /><span class="starter-accent">only what you need.</span></h1><p>An Astro starter with a content-first foundation and AuraCSS styling, ready for fast pages and interactive islands.</p><div class="starter-actions"><a class="starter-button starter-button-primary" href="https://docs.astro.build/">Explore Astro</a><a class="starter-button starter-button-secondary" href="https://auracss.dev">Explore AuraCSS</a></div></div><div class="starter-preview"><div class="starter-preview-frame"><div class="starter-preview-bar"><span>ASTRO PAGE</span><span class="starter-preview-live">ISLAND READY</span></div><div class="starter-preview-scene"><div class="starter-preview-copy"><span>CONTENT FIRST</span><h2>Less shipped.<br />More experienced.</h2><p>Fast by default. Yours by design.</p></div></div><div class="starter-preview-footer"><span>Astro / AuraCSS</span></div></div></div></section>
        <section class="starter-features"><div class="starter-features-intro"><h2>A bright start for content-rich sites.</h2><p>Keep pages lean and add interactivity exactly where it belongs.</p></div><div class="starter-feature-list"><article class="starter-feature-row"><h3>Astro pages</h3><p>Build page-first experiences with Astro components.</p></article><article class="starter-feature-row"><h3>Islands architecture</h3><p>Bring client-side interaction only to the parts that need it.</p></article><article class="starter-feature-row"><h3>Lean styling</h3><p>Use AuraCSS as a responsive base without a UI runtime dependency.</p></article></div></section>
      </main><footer class="starter-footer"><p>ASTRO <span class="starter-brand-accent">×</span> AURACSS</p><p>Made to be made your own.</p></footer>
    </div></div>
    <script>
      document.querySelector('#theme-toggle')?.addEventListener('click', () => {
        const root = document.documentElement;
        root.dataset.auraTheme = root.dataset.auraTheme === 'light' ? 'dark' : 'light';
      });
    </script>
  </body>
</html>
`
    }
  },
  solid: {
    label: 'Solid (Vite)',
    files: {
      'package.json': {
        name: '{{name}}',
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
        dependencies: { 'auracss-ui': '^3.2.3', 'solid-js': '^1.9.0' },
        devDependencies: { 'vite-plugin-solid': '^2.11.0', vite: '^6.0.0' }
      },
      'index.html': `<!doctype html><html lang="en" data-aura-theme="dark"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{{title}}</title></head><body><div id="root"></div><script type="module" src="/src/main.jsx"></script></body></html>
`,
      'vite.config.js': `import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';

export default defineConfig({ plugins: [solid()] });
`,
      'src/main.jsx': `import { render } from 'solid-js/web';
import App from './App.jsx';
import 'auracss-ui';
import 'auracss-ui/dist/aura.css';
import './style.css';

render(() => <App />, document.getElementById('root'));
`,
      'src/App.jsx': `export default function App() {
  const toggleTheme = () => {
    const root = document.documentElement;
    root.dataset.auraTheme = root.dataset.auraTheme === 'light' ? 'dark' : 'light';
  };

  return (
    <div class="starter-page"><div class="starter-shell">
      <header class="starter-nav"><a class="starter-brand" href="#">SOLID <span class="starter-brand-accent">× AURACSS</span></a><button class="starter-theme" type="button" onClick={toggleTheme}>Toggle theme</button></header>
      <main>
        <section class="starter-hero"><div class="starter-copy"><p class="starter-proof">SOLID + AURACSS</p><h1>Build with<br /><span class="starter-accent">precision and speed.</span></h1><p>A SolidJS starter with fine-grained reactivity and AuraCSS components, ready for your next fast interface.</p><div class="starter-actions"><a class="starter-button starter-button-primary" href="https://docs.solidjs.com/">Explore Solid</a><a class="starter-button starter-button-secondary" href="https://auracss.dev">Explore AuraCSS</a></div></div><div class="starter-preview"><div class="starter-preview-frame"><div class="starter-preview-bar"><span>SOLID COMPONENT</span><span class="starter-preview-live">REACTIVE</span></div><div class="starter-preview-scene"><div class="starter-preview-copy"><span>FINE-GRAINED</span><h2>Precise updates.<br />Fluid feel.</h2><p>Performance from the first render.</p></div></div><div class="starter-preview-footer"><span>Solid / AuraCSS</span></div></div></div></section>
        <section class="starter-features"><div class="starter-features-intro"><h2>Direct, fine-grained reactivity.</h2><p>Start from a small component and scale into a fast application.</p></div><div class="starter-feature-list"><article class="starter-feature-row"><h3>Solid primitives</h3><p>Compose interfaces with small, focused reactive building blocks.</p></article><article class="starter-feature-row"><h3>Vite powered</h3><p>Get a familiar development server and production build.</p></article><article class="starter-feature-row"><h3>AuraCSS styling</h3><p>Shape responsive views with a flexible design foundation.</p></article></div></section>
      </main><footer class="starter-footer"><p>SOLID <span class="starter-brand-accent">×</span> AURACSS</p><p>Made to be made your own.</p></footer>
    </div></div>
  );
}
`,
      'src/style.css': starterStyles
    }
  }
};

for (const template of Object.values(templates)) {
  template.files['.prettierignore'] = 'node_modules\n.next\n.env*.local\n*.tsbuildinfo\n';
  template.files['.prettierrc'] = `${JSON.stringify({
    semi: true,
    singleQuote: true,
    tabWidth: 2,
    trailingComma: 'all',
    printWidth: 100,
    bracketSpacing: true,
    arrowParens: 'always'
  }, null, 2)}\n`;
  template.files['types.d.ts'] = 'declare module "*.css";\n';
  const packageJson = template.files['package.json'];
  packageJson.devDependencies = packageJson.devDependencies || {};
  packageJson.devDependencies.prettier = '^3.6.2';
}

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
  -t, --template <name>  Starter: ${Object.keys(templates).join(', ')}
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
        const starterNumbers = Object.keys(templates).map((_, index) => String(index + 1));
        const selected = await ask('Starter number', '1', starterNumbers, rl);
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
          .replaceAll('{{name}}', projectName)
          .replaceAll('{{title}}', projectName);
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
