const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const text = fs.readFileSync('/input/' + name, 'utf8');
const lines = text.split('\n').slice(1, -1);
const encoded = lines.map((line) =>
  line.replace(/(.)\1*/g, (run) => run.length + run[0])
);
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', encoded.join('\n'));
