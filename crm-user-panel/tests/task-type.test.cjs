const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { renderToStaticMarkup } = require('react-dom/server');
const { createElement } = require('react');
const subject = {};
const source = fs.readFileSync(path.join(__dirname, '../src/views/application/components/TaskTypeField.tsx'), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText;
const helpers = {};
const utilitySource = fs.readFileSync(path.join(__dirname, '../src/views/application/components/taskTypes.ts'), 'utf8');
new Function('exports', ts.transpileModule(utilitySource, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText)(helpers);
new Function('exports', 'require', compiled)(subject, (name) => name === './taskTypes' ? helpers : name.includes('/Select') ? { default: () => null } : require(name));
subject.taskTypeOptions = helpers.taskTypeOptions;
const definitions = [
  { id: 'call', type: 'activity_type', name: 'تماس', isActive: true },
  { id: 'catalog', type: 'activity_type', name: 'ارسال کاتالوگ', isActive: true },
  { id: 'inactive', type: 'activity_type', name: 'قدیمی', isActive: false },
  { id: 'status', type: 'activity_status', name: 'انجام شد', isActive: true },
];

test('only active activity types become new choices, preserving server order', () => {
  assert.deepEqual(subject.taskTypeOptions(definitions).map((item) => item.value), ['call', 'catalog']);
});
test('existing inactive assignments remain visible on edit and do not duplicate active ones', () => {
  assert.deepEqual(subject.taskTypeOptions(definitions, { activityTypeDefinitionId: 'inactive', activityType: { name: 'قدیمی' } }).at(-1), { value: 'inactive', label: 'قدیمی (غیرفعال)' });
  assert.equal(subject.taskTypeOptions(definitions, { activityTypeDefinitionId: 'call', activityType: { name: 'تماس' } }).length, 2);
});
test('legacy tasks and empty definitions require no invented type', () => {
  assert.deepEqual(subject.taskTypeOptions([], {}), []);
  assert.match(renderToStaticMarkup(createElement(subject.TaskTypeLabel, { task: {} })), /تعیین نشده/);
});
test('task labels show stored types and safely escape definition names', () => {
  const html = renderToStaticMarkup(createElement(subject.TaskTypeLabel, { task: { activityType: { name: '<تماس>' } } }));
  assert.match(html, /&lt;تماس&gt;/);
  assert.doesNotMatch(html, /تعیین نشده/);
});
