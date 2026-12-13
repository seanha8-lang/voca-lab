// Read the live bank in page order, including any dynamically linked drills.
const { readFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const root = process.argv[2] || join(__dirname, '..');
const read = (file) => readFileSync(join(root, file), 'utf8');
const app = vm.createContext({ crypto, console, window: {}, isSecureContext: false });
for (const [, file] of read('index.html').matchAll(/<script src="([^"]+)"/g))
  vm.runInContext(read(file), app, { filename: file });
const rows = Object.values(vm.runInContext('SPEECH_BY_ID', app)).map((item) => {
  const path = app.clipOf(item.native);
  const available = path && existsSync(join(root, path));
  return {
    id: item.id,
    source: item.sourceId || '',
    text: item.native,
    key: app.vlKey(item.native),
    file: available ? path : '',
    accepted: (item.accepted || []).length,
    alternatives: (item.alts || []).length,
  };
});
for (const source of [false, true]) {
  const selected = rows.filter((r) => !!r.source === source);
  console.error(source ? 'linked' : 'independent', {
    total: selected.length,
    clip: selected.filter((r) => r.file).length,
    accepted: selected.filter((r) => r.accepted).length,
    alternatives: selected.filter((r) => r.alternatives).length,
    either: selected.filter((r) => r.accepted || r.alternatives).length,
    both: selected.filter((r) => r.accepted && r.alternatives).length,
  });
}
console.error('distinct', new Set(rows.map((r) => r.key)).size);
process.stdout.write(JSON.stringify(rows, null, 2) + '\n');
