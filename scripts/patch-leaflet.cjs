const fs = require('fs');
const path = require('path');

const filesToPatch = [
  'node_modules/leaflet/dist/leaflet-src.js',
  'node_modules/leaflet/dist/leaflet-src.esm.js',
  'node_modules/leaflet/dist/leaflet.js'
];

let patchedCount = 0;

filesToPatch.forEach(relPath => {
  const filePath = path.resolve(__dirname, '..', relPath);
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // Unminified patch
  if (content.includes('return el._leaflet_pos || new Point(0, 0);')) {
    content = content.replace(
      'return el._leaflet_pos || new Point(0, 0);',
      'return (el && el._leaflet_pos) || new Point(0, 0);'
    );
    changed = true;
  }

  if (content.includes('function setPosition(el, point) {\n\t/*eslint-disable */\n\tel._leaflet_pos = point;')) {
    content = content.replace(
      'function setPosition(el, point) {\n\t/*eslint-disable */\n\tel._leaflet_pos = point;',
      'function setPosition(el, point) {\n\tif (!el) return;\n\t/*eslint-disable */\n\tel._leaflet_pos = point;'
    );
    changed = true;
  } else if (content.includes('function setPosition(el, point) {\n  \t/*eslint-disable */\n  \tel._leaflet_pos = point;')) {
    content = content.replace(
      'function setPosition(el, point) {\n  \t/*eslint-disable */\n  \tel._leaflet_pos = point;',
      'function setPosition(el, point) {\n  \tif (!el) return;\n  \t/*eslint-disable */\n  \tel._leaflet_pos = point;'
    );
    changed = true;
  }

  // Minified patch
  if (content.includes('._leaflet_pos||new p(0,0)')) {
    content = content.replace(
      /return ([a-zA-Z0-9_]+)\._leaflet_pos\|\|new ([a-zA-Z0-9_]+)\(0,0\)/g,
      'return ($1&&$1._leaflet_pos)||new $2(0,0)'
    );
    changed = true;
  }

  if (content.includes('t._leaflet_pos=e,b.any3d')) {
    content = content.replace(
      'function Z(t,e){t._leaflet_pos=e,',
      'function Z(t,e){if(!t)return;t._leaflet_pos=e,'
    );
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    patchedCount++;
    console.log(`[patch-leaflet] Successfully patched ${relPath}`);
  }
});

console.log(`[patch-leaflet] Done. Patched ${patchedCount} files.`);
