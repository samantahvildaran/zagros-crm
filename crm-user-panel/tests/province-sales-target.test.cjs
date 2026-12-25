const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
function compile(relative, imports = {}) {
  const source = fs.readFileSync(path.join(__dirname, relative), 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports = {};
  new Function('require', 'exports', code)(name => imports[name] || require(name), exports);
  return exports;
}
const currency = compile('../src/utils/currency.ts');
const { provinceSalesTargetText } = compile('../src/utils/provinceSalesTarget.ts', { './currency': currency });
test('four billion rial is displayed as four hundred million toman per month', () => {
  assert.equal(provinceSalesTargetText('یزد', 4_000_000_000), 'هدف فروش یزد: ۴۰۰ میلیون تومان در ماه');
});
test('sub-million targets preserve the ten-rial-to-one-toman conversion', () => {
  assert.equal(provinceSalesTargetText('قم', 125), 'هدف فروش قم: ۱۲٫۵ تومان در ماه');
});
test('missing targets are explicit and are not replaced by zero or another province target', () => {
  assert.equal(provinceSalesTargetText('یزد', null), 'هدف فروش یزد: تعیین نشده');
  assert.equal(provinceSalesTargetText('تهران', undefined), 'هدف فروش تهران: در دسترس نیست');
  assert.equal(provinceSalesTargetText('فارس', NaN), 'هدف فروش فارس: در دسترس نیست');
});
