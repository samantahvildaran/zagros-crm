const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const source = fs.readFileSync(path.resolve(__dirname,'../src/views/sales-analytics-module/sales-followups/followUpContext.ts'),'utf8');
const compiled = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const helpers = {};
new Function('exports',compiled)(helpers);
const {emptyFollowUp,validateFollowUp,followUpPrompt}=helpers;
const options={customers:[{id:'customer-a',fullName:'PRIVATE_CUSTOMER_NAME',phone:'PRIVATE_PHONE',email:'PRIVATE_EMAIL'}],products:[{id:7,name:'محصول آزمایشی'}],leads:[{id:'lead-a',customerId:'customer-a'},{id:'foreign-lead',customerId:'customer-b'}],definitions:{salesStages:[{id:'stage-a',name:'مذاکره'},{id:'stage-b',name:'پیش‌فاکتور'}],followUpMethods:[],referralSources:[],purchasePowers:[],activityStatuses:[],customerNeeds:[],priceDecisions:[],priorities:[]}};
const valid=()=>({...emptyFollowUp(),customerId:'customer-a',productId:7});
test('does not allow missing or out-of-scope customers/products or mismatched leads',()=>{
  assert(validateFollowUp(emptyFollowUp(),options));
  assert(validateFollowUp({...valid(),customerId:'customer-b'},options));
  assert(validateFollowUp({...valid(),productId:99},options));
  assert(validateFollowUp({...valid(),leadId:'foreign-lead'},options));
  assert.equal(validateFollowUp({...valid(),leadId:'lead-a'},options),'');
});
test('rejects invalid probability, date, and excessive notes before submission',()=>{
  for(const successProbability of [-1,101,NaN,2.5])assert(validateFollowUp({...valid(),successProbability},options));
  assert(validateFollowUp({...valid(),nextFollowUpAt:'invalid-date'},options));
  assert(validateFollowUp({...valid(),note:'x'.repeat(5001)},options));
  assert.equal(validateFollowUp({...valid(),nextFollowUpAt:'2026-10-20T09:30:00+03:30',successProbability:100},options),'');
});
test('AI draft context excludes customer identity, contact details, lead IDs and freeform notes',()=>{
  const prompt=followUpPrompt({...valid(),leadId:'lead-a',note:'PRIVATE_NEGOTIATION_NOTE'},options);
  for(const value of ['PRIVATE_CUSTOMER_NAME','PRIVATE_PHONE','PRIVATE_EMAIL','PRIVATE_NEGOTIATION_NOTE','customer-a','lead-a'])assert(!prompt.includes(value));
  assert(prompt.includes('محصول آزمایشی'));
  assert(prompt.length<=2000);
});
test('changing selected stage changes the suggestion context; unmatched definitions are not invented',()=>{
  const first=followUpPrompt({...valid(),salesStageDefinitionId:'stage-a'},options);
  const next=followUpPrompt({...valid(),salesStageDefinitionId:'stage-b'},options);
  assert.notEqual(first,next);assert(first.includes('مذاکره'));assert(next.includes('پیش‌فاکتور'));
  assert(followUpPrompt({...valid(),salesStageDefinitionId:'unknown'},options).includes('انتخاب نشده'));
});
