import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const esriEnabled = process.env.VITE_ENABLE_ESRI_SATELLITE === 'true';

function walkDir(dir, base = dir) {
  const items = readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const item of items) {
    const full = path.join(dir, item.name);
    const rel = path.relative(base, full).replace(/\\/g, '/');
    files.push({ rel, full, isDir: item.isDirectory() });
    if (item.isDirectory()) {
      files.push(...walkDir(full, base));
    }
  }
  return files;
}

if (!existsSync(distDir)) {
  console.error('BŁĄD verify:dist: katalog dist/ nie istnieje.');
  process.exit(1);
}

const entries = walkDir(distDir);
const filesOnly = entries.filter((e) => !e.isDir);

const forbiddenPathPatterns = [
  /^assets\/aistudio(\/|$)/i,
  /(^|\/)Biblia[^/]*\.md$/i,
  /(^|\/)[^/]*Prompt[^/]*\.md$/i,
  /(^|\/)Screenshot_[^/]+$/i,
  /(^|\/)\.env/i,
  /(^|\/)THIRD_PARTY_NOTICES\.md$/i,
  /(^|\/)RAPORT_AUDYTU_I_NAPRAWY\.md$/i,
];

const forbiddenFiles = entries
  .map((e) => e.rel)
  .filter((rel) => forbiddenPathPatterns.some((re) => re.test(rel)));

if (forbiddenFiles.length > 0) {
  console.error('BŁĄD verify:dist: wykryto niedozwolone pliki w dist/:', forbiddenFiles.join(', '));
  process.exit(1);
}

const requiredFiles = ['index.html', 'manifest.webmanifest', 'sw.js', 'icon.svg', 'pwa-192x192.png'];
for (const req of requiredFiles) {
  if (!existsSync(path.join(distDir, req))) {
    console.error(`BŁĄD verify:dist: brak wymaganego pliku produkcyjnego w dist/: ${req}`);
    process.exit(1);
  }
}

const indexHtml = readFileSync(path.join(distDir, 'index.html'), 'utf8');
if (/unsafe-eval/i.test(indexHtml)) {
  console.error('BŁĄD verify:dist: index.html zawiera niedozwolone unsafe-eval.');
  process.exit(1);
}
if (/frame-ancestors/i.test(indexHtml)) {
  console.error('BŁĄD verify:dist: index.html zawiera frame-ancestors w meta tagu (musi być nagłówkiem HTTP).');
  process.exit(1);
}
if (!indexHtml.includes('https://tile.openstreetmap.org') || indexHtml.includes('*.tile.openstreetmap.org')) {
  console.error('BŁĄD verify:dist: meta CSP w index.html musi wskazywać dokładny host https://tile.openstreetmap.org bez subdomen *.');
  process.exit(1);
}

const textBundles = filesOnly.filter((f) => /\.(js|html|css|webmanifest|json)$/i.test(f.rel));
for (const file of textBundles) {
  const content = readFileSync(file.full, 'utf8');
  if (content.includes('{s}.tile.openstreetmap.org')) {
    console.error(`BŁĄD verify:dist: plik ${file.rel} nadal zawiera {s}.tile.openstreetmap.org.`);
    process.exit(1);
  }
  if (/^\*\*Czytanie\s*\(/m.test(content)) {
    console.error(`BŁĄD verify:dist: plik ${file.rel} zawiera dosłowny blok **Czytanie (.`);
    process.exit(1);
  }
  if (file.rel === 'sw.js' && content.includes('arcgisonline.com')) {
    console.error('BŁĄD verify:dist: sw.js nie może zawierać reguły cache dla arcgisonline.com.');
    process.exit(1);
  }
  if (!esriEnabled && content.includes('server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile')) {
    console.error(`BŁĄD verify:dist: plik ${file.rel} zawiera aktywny URL kafli Esri przy wyłączonej fladze.`);
    process.exit(1);
  }
}

console.log(`verify:dist OK — sprawdzono ${filesOnly.length} plików w dist/, brak wycieków materiałów redakcyjnych, BT5 i nieautoryzowanego cache Esri.`);
