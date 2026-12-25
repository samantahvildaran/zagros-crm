const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { MemoryRouter } = require('react-router-dom');

function compile(relative, overrides = {}) {
  const source = fs.readFileSync(path.resolve(__dirname, relative), 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX,
  } }).outputText;
  const exports = {};
  new Function('require', 'exports', code)(id => overrides[id] || require(id), exports);
  return exports;
}
const workflow = compile('../src/utils/quoteWorkflow.ts');
const QuoteActions = compile('../src/components/sales-document-details/QuoteActions.tsx', {
  '../../core/api/apiClient': {},
  '../../utils/quoteWorkflow': workflow,
  '../modal/Modal': () => null,
  '../modal/ConfirmDeleteModal': () => null,
}).default;
const render = props => renderToStaticMarkup(React.createElement(MemoryRouter, null,
  React.createElement(QuoteActions, { id: 7, onDeleted() {}, ...props })));

test('older servers cannot display active documents as archived', () => {
  assert(workflow.quoteArchiveListError([{ archivedAt: null }], true));
  assert(workflow.quoteArchiveListError([{}], true));
  assert.equal(workflow.quoteArchiveListError([{ archivedAt: '2026-10-25T00:00:00Z' }], true), '');
  assert.equal(workflow.quoteArchiveListError([], true), '');
  assert.equal(workflow.quoteArchiveListError([{ archivedAt: null }], false), '');
  assert(workflow.quoteArchiveListError([{ archivedAt: '2026-10-25T00:00:00Z' }], false));
});
test('unfinished awaiting-customer quotes offer archive without edit/delete', () => {
  const html = render({ status: 'awaiting_customer', canArchive: true });
  assert(html.includes('بایگانی'));
  assert(!html.includes('ویرایش و ارسال'));
  assert(!html.includes('حذف'));
});
test('finalized purchases do not offer archive', () => {
  assert.equal(render({ status: 'customer_approved', canArchive: false }), '');
});
test('archived drafts offer restore while retaining their approval status', () => {
  const html = render({ status: 'draft', archivedAt: '2026-10-25T00:00:00Z' });
  assert(html.includes('بازگردانی از بایگانی'));
  assert(!html.includes('ویرایش و ارسال'));
  assert(!html.includes('حذف'));
});
test('active drafts retain edit/delete and can also be archived', () => {
  const html = render({ status: 'draft', canArchive: true });
  for (const label of ['ویرایش و ارسال', 'حذف', 'بایگانی']) assert(html.includes(label));
});
