const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const proxyCandidates = [
  path.join(root, 'src', 'proxy.ts'),
  path.join(root, 'src', 'proxy.js'),
];
const hasProxy = proxyCandidates.some((file) => fs.existsSync(file));

if (hasProxy) {
  for (const file of [
    path.join(root, 'src', 'middleware.ts'),
    path.join(root, 'src', 'middleware.js'),
    path.join(root, 'src', 'src', 'middleware.ts'),
    path.join(root, 'src', 'src', 'middleware.js'),
  ]) {
    if (fs.existsSync(file)) {
      fs.rmSync(file, { force: true });
      console.log(`Removed stale Next middleware: ${path.relative(root, file)}`);
    }
  }
}
