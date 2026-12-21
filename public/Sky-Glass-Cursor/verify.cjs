const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const baseline = require('./original-files.json');
const changed = [];
for (const [file, expected] of Object.entries(baseline)) {
  const name = path.join(__dirname,file);
  if (!fs.existsSync(name) || crypto.createHash('sha256').update(fs.readFileSync(name)).digest('hex') !== expected) changed.push(file);
}
if (changed.length) {
  console.error('Files differing from the original export:\n' + changed.join('\n'));
  process.exitCode=1;
} else console.log('All '+Object.keys(baseline).length+' website files match the original export.');
