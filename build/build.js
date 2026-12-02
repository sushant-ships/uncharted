// Rebuilds ../index.html from template.html + map.json.  Usage: node build.js
// To regenerate map.json (only if the home city or ring distances change): npm install, then node map.js
const fs = require('fs'), path = require('path');
const t = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
const m = fs.readFileSync(path.join(__dirname, 'map.json'), 'utf8');
fs.writeFileSync(path.join(__dirname, '..', 'index.html'), t.replace('__MAP__', () => m));
console.log('built index.html');
