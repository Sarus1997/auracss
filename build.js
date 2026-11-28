const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
const srcDir = path.join(__dirname, 'src');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

console.log('⚡ Building AuraCSS...');

const cssEntryPath = path.join(srcDir, 'aura.css');
if (!fs.existsSync(cssEntryPath)) throw new Error(`Missing stylesheet entry: ${cssEntryPath}`);
const cssEntry = fs.readFileSync(cssEntryPath, 'utf8');
const importPattern = /^\s*@import\s+["']([^"']+)["']\s*;/gm;
const cssFiles = [];
let importMatch;
while ((importMatch = importPattern.exec(cssEntry)) !== null) {
  const filePath = path.resolve(path.dirname(cssEntryPath), importMatch[1]);
  const relativeToSrc = path.relative(srcDir, filePath);
  if (relativeToSrc === '..' || relativeToSrc.startsWith(`..${path.sep}`) || path.isAbsolute(relativeToSrc)) {
    throw new Error(`Stylesheet import is outside src/: ${importMatch[1]}`);
  }
  if (!fs.existsSync(filePath)) throw new Error(`Missing stylesheet source: ${filePath}`);
  cssFiles.push(filePath);
}
if (cssFiles.length !== (cssEntry.match(/@import\b/g) || []).length) {
  throw new Error(`Unsupported or malformed import in stylesheet entry: ${cssEntryPath}`);
}
if (!cssFiles.length) throw new Error(`No stylesheet imports found in: ${cssEntryPath}`);

const combinedCSS = cssFiles.map(filePath => fs.readFileSync(filePath, 'utf8')).join('\n');

// 4. บันทึกไปที่ dist/aura.css
fs.writeFileSync(path.join(distDir, 'aura.css'), combinedCSS);
console.log('✅ CSS Compiled: dist/aura.css');

// 5. คัดลอก JS
const srcJS = path.join(__dirname, 'src', 'aura.js');
if (!fs.existsSync(srcJS)) throw new Error(`Missing JavaScript source: ${srcJS}`);
fs.copyFileSync(srcJS, path.join(distDir, 'aura.js'));
console.log('✅ JS Bundled: dist/aura.js');

// 6. Assemble the showcase from its page and component fragments.
const pageSource = path.join(srcDir, 'pages', 'index.html');
if (!fs.existsSync(pageSource)) throw new Error(`Missing page source: ${pageSource}`);

const includePattern = /<!--\s*@include\s+([\s\S]+?)\s*-->/g;
const pageTemplate = fs.readFileSync(pageSource, 'utf8');
const assembledPage = pageTemplate.replace(includePattern, (include, relativePath) => {
  const includePath = path.resolve(path.dirname(pageSource), relativePath.trim());
  const relativeToSrc = path.relative(srcDir, includePath);
  if (relativeToSrc.startsWith('..') || path.isAbsolute(relativeToSrc)) {
    throw new Error(`Page include is outside src/: ${relativePath.trim()}`);
  }
  if (!fs.existsSync(includePath)) throw new Error(`Missing page include: ${includePath}`);
  return fs.readFileSync(includePath, 'utf8');
});

if (/<!--\s*@include\s+[\s\S]+?\s*-->/.test(assembledPage)) {
  throw new Error('Unresolved page include found in src/pages/index.html');
}
fs.writeFileSync(path.join(__dirname, 'index.html'), assembledPage);
console.log('✅ HTML Assembled: index.html');

console.log('🎉 เสร็จเรียบร้อย พร้อมใช้งาน!');