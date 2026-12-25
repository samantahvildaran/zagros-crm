const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const exportsUnderTest = {};
const source = fs.readFileSync(path.join(__dirname, '../src/utils/quoteProductFilters.ts'), 'utf8');
new Function('exports', ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText)(exportsUnderTest);
const { changeQuoteProductFilter: change, emptyQuoteProductFilters: empty, quoteProductFilterQuery: query } = exportsUnderTest;
const selected = () => ({ categoryId: '1', design: 'مرمر', size: '60×120', warehouseId: '9' });
test('category changes clear every downstream choice without modifying the previous object', () => {
  const old = selected();
  assert.deepEqual(change(old, 'categoryId', '2'), { categoryId: '2', design: '', size: '', warehouseId: '' });
  assert.deepEqual(old, selected());
});
test('design changes retain category but clear size/warehouse', () => {
  assert.deepEqual(change(selected(), 'design', 'چوب'), { categoryId: '1', design: 'چوب', size: '', warehouseId: '' });
});
test('size changes clear only the warehouse filter', () => {
  assert.deepEqual(change(selected(), 'size', '30×60'), { categoryId: '1', design: 'مرمر', size: '30×60', warehouseId: '' });
});
test('warehouse changes preserve all upstream filters', () => {
  assert.deepEqual(change(selected(), 'warehouseId', '10'), { ...selected(), warehouseId: '10' });
});
test('clearing a filter also clears all dependent choices', () => {
  assert.deepEqual(change(selected(), 'categoryId', null), empty());
  assert.deepEqual(change(selected(), 'design', null), { categoryId: '1', design: '', size: '', warehouseId: '' });
});
test('empty optional choices are omitted while Persian names and sizes remain intact', () => {
  assert.deepEqual(query(empty()), { categoryId: undefined, design: undefined, size: undefined, warehouseId: undefined });
  assert.deepEqual(query(selected()), selected());
});
