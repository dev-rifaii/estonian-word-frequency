const fs = require('node:fs');
const path = require('node:path');

const htmlPath = path.resolve(__dirname, 'wiktionary.html');
const outputPath = path.resolve(__dirname, 'estonian_words.csv');

const html = fs.readFileSync(htmlPath, 'utf8');
const regex = /<li>\s*<span[^>]*lang=(?:"|')et(?:"|')[^>]*>\s*<a[^>]*>([^<]+)<\/a>/gi;

const words = [];
let match;
while ((match = regex.exec(html)) !== null) {
  words.push(match[1].trim());
}

if (!words.length) {
  throw new Error('No Estonian words found in wiktionary.html');
}

const csv = ['word', ...words.map(word => `"${word.replace(/"/g, '""')}"`)].join('\n');
fs.writeFileSync(outputPath, csv, 'utf8');

console.log(`Wrote ${words.length} words to ${outputPath}`);
