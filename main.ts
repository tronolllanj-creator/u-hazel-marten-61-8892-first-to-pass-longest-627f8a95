const { readdirSync, readFileSync, writeFileSync } = require('node:fs');
const files = readdirSync('/input/');
const inputFilename = files[0];
const text = readFileSync('/input/' + inputFilename, 'utf8');
const outputFilename = inputFilename.slice(0, -2) + 'out';
const processed = text.endsWith('\n') ? text.slice(0, -1) : text;
const rawLines = processed.split('\n');
const answers = [];
for (let l = 0; l < rawLines.length; l++) {
  const line = rawLines[l];
  const n = line.length;
  if (n === 0) {
    answers.push('0');
    continue;
  }
  const t = new Int32Array(2 * n + 3);
  t[0] = -2;
  t[1] = 0;
  for (let i = 0; i < n; i++) {
    t[2 * i + 2] = line.charCodeAt(i);
    t[2 * i + 3] = 0;
  }
  t[t.length - 1] = -1;
  const tn = t.length;
  const p = new Int32Array(tn);
  let c = 0;
  let r = 0;
  let best = n === 0 ? 0 : 1;
  for (let i = 0; i < tn; i++) {
    let mirror = 2 * c - i;
    if (i < r) {
      const p_mirror = p[mirror];
      const r_minus_i = r - i;
      p[i] = p_mirror < r_minus_i ? p_mirror : r_minus_i;
    } else {
      p[i] = 0;
    }
    while (t[i + p[i] + 1] === t[i - p[i] - 1]) {
      p[i]++;
    }
    if (i + p[i] > r) {
      c = i;
      r = i + p[i];
    }
    if (p[i] > best) {
      best = p[i];
    }
  }
  answers.push(String(best));
}
writeFileSync('/output/' + outputFilename, answers.join('\n') + '\n');
