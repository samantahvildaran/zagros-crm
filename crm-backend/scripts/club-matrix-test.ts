/**
 * Matrix test: every club endpoint × meaningful parameter combinations
 * + happy/edge/error cases for settings, category, campaigns, occasions.
 *
 *   npx ts-node --transpile-only scripts/club-matrix-test.ts
 */
import * as fs from 'fs';
import * as path from 'path';

(() => {
  try {
    const raw = fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8');
    raw.split(/\r?\n/).forEach((line) => {
      const m = line.match(/^([^#=]+)=(.*)$/);
      if (!m) return;
      if (!process.env[m[1].trim()]) process.env[m[1].trim()] = m[2].trim();
    });
  } catch {
    /* ignore */
  }
})();

const API = process.env.LOAD_TEST_API || 'http://localhost:3000/api';
const TOKEN =
  process.env.LOAD_TEST_TOKEN ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwOGJkOWI0Ny05ODk2LTQ1NzgtOGM5ZC1lZWQzNzY1OTdkZDAiLCJ1c2VybmFtZSI6InlvdXNvZiIsIm1vYmlsZSI6IjA5MTA3ODYwNDc1IiwicGxhbiI6InBsYW4tcHJvZmVzc2lvbmFsIiwiaWF0IjoxNzg0ODkwNjU0LCJleHAiOjE3ODU0OTU0NTR9.vRoljANwh22PsKzRxmov--8EwyLhh7Z8F4PB9hgs2nY';

type Expect = {
  ok?: boolean;
  status?: number | number[];
  statusMin?: number;
  statusMax?: number;
};

type Case = {
  name: string;
  method?: string;
  path: string;
  body?: any;
  auth?: boolean | string;
  expect?: Expect;
  group: string;
};

function isoDaysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function qs(params: Record<string, string | number | boolean | undefined | null>) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    sp.set(k, String(v));
  });
  const s = sp.toString();
  return s ? `?${s}` : '';
}

const ranges = {
  none: {},
  d7: { from: isoDaysAgo(7), to: new Date().toISOString() },
  d30: { from: isoDaysAgo(30), to: new Date().toISOString() },
  d90: { from: isoDaysAgo(90), to: new Date().toISOString() },
  d365: { from: isoDaysAgo(365), to: new Date().toISOString() },
  future: {
    from: new Date(Date.now() + 86400000).toISOString(),
    to: new Date(Date.now() + 7 * 86400000).toISOString(),
  },
  inverted: { from: new Date().toISOString(), to: isoDaysAgo(30) },
};

const cases: Case[] = [];

function add(
  group: string,
  name: string,
  path: string,
  extra: Partial<Case> = {},
) {
  cases.push({ group, name, path, auth: true, expect: { ok: true }, ...extra });
}

// ── Settings ──
add('settings', 'get settings', '/club/settings');
for (const days of [null, 30, 90, 180, 365]) {
  add('settings', `patch ranking=${days ?? 'lifetime'}`, '/club/settings', {
    method: 'PATCH',
    body: { rankingPeriodDays: days, churnDays: days === 30 ? 60 : 90 },
  });
}
add('settings', 'patch churn only', '/club/settings', {
  method: 'PATCH',
  body: { churnDays: 45 },
});

// ── Category repurchase ──
add('category', 'list categories', '/club/categories/repurchase');
add('category', 'upsert category', '/club/categories/repurchase', {
  method: 'PUT',
  body: { categoryName: '__matrix_test__', repurchaseDays: 120 },
});
add('category', 'upsert invalid days', '/club/categories/repurchase', {
  method: 'PUT',
  body: { categoryName: '__matrix_test__', repurchaseDays: 0 },
  expect: { ok: false, statusMin: 400, statusMax: 499 },
});
add('category', 'delete category', '/club/categories/repurchase/%5F%5Fmatrix_test%5F%5F', {
  method: 'DELETE',
});

// ── Sales reports × ranges × sorts ──
for (const [rk, range] of Object.entries(ranges)) {
  add('sales', `summary ${rk}`, `/club/reports/sales/summary${qs(range)}`);
  for (const sortBy of ['qty', 'amount'] as const) {
    add(
      'sales',
      `products ${rk} sort=${sortBy}`,
      `/club/reports/sales/products${qs({ ...range, sortBy, limit: 50 })}`,
    );
    add(
      'sales',
      `categories ${rk} sort=${sortBy}`,
      `/club/reports/sales/categories${qs({ ...range, sortBy })}`,
    );
  }
  for (const membersOnly of [true, false]) {
    add(
      'sales',
      `heatmap ${rk} membersOnly=${membersOnly}`,
      `/club/reports/sales/heatmap${qs({ ...range, membersOnly })}`,
    );
  }
  add('sales', `revenue ${rk}`, `/club/reports/revenue${qs(range)}`);
  add('sales', `online ${rk}`, `/club/reports/online${qs(range)}`);
  add(
    'sales',
    `abandoned ${rk}`,
    `/club/reports/abandoned-carts${qs({ ...range, limit: 50 })}`,
  );
  add(
    'sales',
    `conversion ${rk}`,
    `/club/reports/conversion${qs(range)}`,
  );
}

// ── Loyalty variants ──
for (const rollingDays of [30, 90, 180]) {
  add(
    'loyalty',
    `retention rolling=${rollingDays}`,
    `/club/reports/retention${qs({ rollingDays })}`,
  );
}
for (const metric of ['points', 'spent', 'orders'] as const) {
  for (const limit of [10, 50]) {
    add(
      'loyalty',
      `top-customers metric=${metric} limit=${limit}`,
      `/club/reports/top-customers${qs({ metric, limit })}`,
    );
  }
}
add('loyalty', 'tiers', '/club/reports/tiers');
for (const days of [7, 14, 30]) {
  add('loyalty', `birthdays days=${days}`, `/club/reports/birthdays${qs({ days })}`);
}
for (const membersOnly of [true, false]) {
  for (const churnDays of [30, 90, 180]) {
    add(
      'loyalty',
      `churn membersOnly=${membersOnly} days=${churnDays}`,
      `/club/reports/churn${qs({ membersOnly, churnDays, limit: 50 })}`,
    );
  }
}
add('loyalty', 'vip', '/club/reports/vip');
for (const limit of [10, 50, 100]) {
  add('loyalty', `clv limit=${limit}`, `/club/reports/clv${qs({ limit })}`);
}

// ── Cross-sell ──
for (const minSupport of [1, 3, 10]) {
  add(
    'cross',
    `cross-sell minSupport=${minSupport}`,
    `/club/reports/cross-sell${qs({ minSupport, limit: 50 })}`,
  );
}
add(
  'cross',
  'cross-sell productId=1000',
  `/club/reports/cross-sell${qs({ minSupport: 1, productId: 1000, limit: 20 })}`,
);

// ── Occasions ──
add('occasions', 'list all', '/club/occasions');
for (let m = 1; m <= 12; m++) {
  add('occasions', `list month=${m}`, `/club/occasions${qs({ month: m })}`);
}
add('occasions', 'create manual', '/club/occasions', {
  method: 'POST',
  body: {
    title: `مناسبت ماتریکس ${Date.now()}`,
    month: 7,
    day: 15,
    description: 'تست ماتریکس',
  },
});
add('occasions', 'create invalid day', '/club/occasions', {
  method: 'POST',
  body: { title: 'bad', month: 13, day: 40 },
  expect: { ok: false, statusMin: 400, statusMax: 499 },
});

// ── Campaigns list/overview ──
add('campaigns', 'list', '/club/campaigns');
add('campaigns', 'overview', '/club/campaigns/overview');

// Campaign CRUD matrix filled at runtime after create
const campaignTypes = ['festival', 'birthday', 'promotion', 'custom'];
const campaignStatuses = ['draft', 'active', 'paused', 'ended'];

// ── Auth / error cases ──
add('errors', 'no auth settings', '/club/settings', {
  auth: false,
  expect: { ok: false, statusMin: 401, statusMax: 401 },
});
add('errors', 'bad token', '/club/settings', {
  auth: 'bad.token.value',
  expect: { ok: false, statusMin: 401, statusMax: 401 },
});
add('errors', 'campaign not found', '/club/campaigns/00000000-0000-0000-0000-000000000000', {
  expect: { ok: false, statusMin: 404, statusMax: 404 },
});
add('errors', 'create campaign missing title', '/club/campaigns', {
  method: 'POST',
  body: {
    title: '   ',
    startAt: isoDaysAgo(1),
    endAt: new Date().toISOString(),
  },
  expect: { ok: false, statusMin: 400, statusMax: 499 },
});
add('errors', 'create campaign bad dates', '/club/campaigns', {
  method: 'POST',
  body: {
    title: 'bad dates',
    startAt: 'not-a-date',
    endAt: 'also-bad',
  },
  expect: { ok: false, statusMin: 400, statusMax: 499 },
});
add('errors', 'create campaign end before start', '/club/campaigns', {
  method: 'POST',
  body: {
    title: 'end before start',
    startAt: new Date().toISOString(),
    endAt: isoDaysAgo(10),
  },
  expect: { ok: false, statusMin: 400, statusMax: 499 },
});

type Result = {
  group: string;
  name: string;
  method: string;
  path: string;
  status: number;
  ms: number;
  ok: boolean;
  expectedOk: boolean;
  pass: boolean;
  error?: string;
};

async function call(c: Case): Promise<Result> {
  const method = (c.method || 'GET').toUpperCase();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (c.auth === false) {
    /* no auth */
  } else if (typeof c.auth === 'string') {
    headers.Authorization = `Bearer ${c.auth}`;
  } else {
    headers.Authorization = `Bearer ${TOKEN}`;
  }

  const t0 = Date.now();
  let status = 0;
  let err: string | undefined;
  try {
    const res = await fetch(`${API}${c.path}`, {
      method,
      headers,
      body: c.body != null ? JSON.stringify(c.body) : undefined,
    });
    status = res.status;
    // drain body
    await res.text().catch(() => '');
  } catch (e: any) {
    err = e.message || String(e);
    status = 0;
  }
  const ms = Date.now() - t0;
  const expect = c.expect || { ok: true };
  const httpOk = status >= 200 && status < 300;
  let pass = true;
  if (expect.ok === true) pass = httpOk;
  if (expect.ok === false) pass = !httpOk;
  if (expect.status != null) {
    const arr = Array.isArray(expect.status) ? expect.status : [expect.status];
    pass = pass && arr.includes(status);
  }
  if (expect.statusMin != null) pass = pass && status >= expect.statusMin;
  if (expect.statusMax != null) pass = pass && status <= expect.statusMax;
  if (err) pass = expect.ok === false ? false : false;

  return {
    group: c.group,
    name: c.name,
    method,
    path: c.path,
    status,
    ms,
    ok: httpOk,
    expectedOk: expect.ok !== false,
    pass,
    error: err,
  };
}

async function campaignLifecycle(): Promise<Result[]> {
  const out: Result[] = [];
  const createdIds: string[] = [];

  for (const type of campaignTypes) {
    for (const status of campaignStatuses) {
      const name = `create type=${type} status=${status}`;
      const body = {
        title: `ماتریکس ${type}/${status} ${Date.now()}`,
        type,
        status,
        startAt: isoDaysAgo(5),
        endAt: new Date(Date.now() + 10 * 86400000).toISOString(),
        description: `lifecycle ${type}`,
        metadata: {
          goal: 'فروش',
          link: 'https://example.com',
          targeting: { genderMale: true },
          budget: { total: '1000', daily: '100', strategy: 'smart' },
        },
      };
      const r = await call({
        group: 'campaign-lifecycle',
        name,
        path: '/club/campaigns',
        method: 'POST',
        body,
        auth: true,
        expect: { ok: true },
      });
      out.push(r);
      if (r.pass) {
        // fetch id
        const res = await fetch(`${API}/club/campaigns`, {
          headers: { Authorization: `Bearer ${TOKEN}` },
        });
        const list = (await res.json()) as any[];
        const found = list.find((c) => c.name === body.title || c.title === body.title);
        // list returns mapped name
        const hit =
          list.find((c) => c.name === body.title) ||
          list.find((c) => String(c.name || '').includes(`ماتریکس ${type}/${status}`));
        if (hit?.id) createdIds.push(hit.id);
      }
    }
  }

  // If create returned body with id — better: create one dedicated and walk statuses
  const dedicated = await fetch(`${API}/club/campaigns`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: `ماتریکس lifecycle dedicated ${Date.now()}`,
      type: 'festival',
      status: 'draft',
      startAt: isoDaysAgo(3),
      endAt: new Date(Date.now() + 14 * 86400000).toISOString(),
      metadata: { goal: 'فروش' },
    }),
  });
  const dedicatedBody = await dedicated.json();
  const id = dedicatedBody?.id as string | undefined;
  out.push({
    group: 'campaign-lifecycle',
    name: 'create dedicated',
    method: 'POST',
    path: '/club/campaigns',
    status: dedicated.status,
    ms: 0,
    ok: dedicated.ok,
    expectedOk: true,
    pass: dedicated.ok && !!id,
  });

  if (id) {
    for (const status of campaignStatuses) {
      out.push(
        await call({
          group: 'campaign-lifecycle',
          name: `patch status=${status}`,
          path: `/club/campaigns/${id}`,
          method: 'PATCH',
          body: { status, title: `ماتریکس dedicated → ${status}` },
          expect: { ok: true },
        }),
      );
    }
    out.push(
      await call({
        group: 'campaign-lifecycle',
        name: 'get campaign',
        path: `/club/campaigns/${id}`,
        expect: { ok: true },
      }),
    );
    out.push(
      await call({
        group: 'campaign-lifecycle',
        name: 'effectiveness',
        path: `/club/campaigns/${id}/effectiveness`,
        expect: { ok: true },
      }),
    );
    out.push(
      await call({
        group: 'campaign-lifecycle',
        name: 'patch metadata merge',
        path: `/club/campaigns/${id}`,
        method: 'PATCH',
        body: {
          metadata: { creative: { title: 'updated', description: 'x' } },
        },
        expect: { ok: true },
      }),
    );
    out.push(
      await call({
        group: 'campaign-lifecycle',
        name: 'delete campaign',
        path: `/club/campaigns/${id}`,
        method: 'DELETE',
        expect: { ok: true },
      }),
    );
    out.push(
      await call({
        group: 'campaign-lifecycle',
        name: 'get after delete → 404',
        path: `/club/campaigns/${id}`,
        expect: { ok: false, status: 404 },
      }),
    );
  }

  // cleanup type×status creates (best effort by listing recent matrix titles)
  try {
    const res = await fetch(`${API}/club/campaigns`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });
    const list = (await res.json()) as any[];
    const toDelete = list
      .filter((c) => String(c.name || '').startsWith('ماتریکس '))
      .slice(0, 40);
    for (const c of toDelete) {
      out.push(
        await call({
          group: 'campaign-lifecycle',
          name: `cleanup ${c.id.slice(0, 8)}`,
          path: `/club/campaigns/${c.id}`,
          method: 'DELETE',
          expect: { ok: true },
        }),
      );
    }
  } catch {
    /* ignore */
  }

  return out;
}

async function main() {
  console.log(`Matrix cases (static): ${cases.length}`);
  const results: Result[] = [];

  for (const c of cases) {
    const r = await call(c);
    results.push(r);
    const mark = r.pass ? 'PASS' : 'FAIL';
    console.log(
      `${mark} ${String(r.ms).padStart(4)}ms ${r.status} [${r.group}] ${r.name}`,
    );
  }

  console.log('\n=== Campaign lifecycle ===');
  const life = await campaignLifecycle();
  results.push(...life);
  for (const r of life) {
    const mark = r.pass ? 'PASS' : 'FAIL';
    console.log(
      `${mark} ${String(r.ms).padStart(4)}ms ${r.status} [${r.group}] ${r.name}`,
    );
  }

  const byGroup = new Map<string, { pass: number; fail: number; maxMs: number }>();
  for (const r of results) {
    const g = byGroup.get(r.group) || { pass: 0, fail: 0, maxMs: 0 };
    if (r.pass) g.pass++;
    else g.fail++;
    g.maxMs = Math.max(g.maxMs, r.ms);
    byGroup.set(r.group, g);
  }

  const failed = results.filter((r) => !r.pass);
  console.log('\n=== GROUP SUMMARY ===');
  for (const [g, s] of byGroup) {
    console.log(
      `${g.padEnd(22)} pass=${s.pass} fail=${s.fail} max=${s.maxMs}ms`,
    );
  }

  console.log('\n=== TOTAL ===');
  console.log(
    JSON.stringify(
      {
        total: results.length,
        passed: results.filter((r) => r.pass).length,
        failed: failed.length,
        maxMs: Math.max(...results.map((r) => r.ms), 0),
        avgMs: Math.round(
          results.reduce((s, r) => s + r.ms, 0) / Math.max(results.length, 1),
        ),
        failures: failed.map((f) => ({
          group: f.group,
          name: f.name,
          status: f.status,
          error: f.error,
        })),
      },
      null,
      2,
    ),
  );

  if (failed.length) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
