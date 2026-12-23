import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  LatestRequestGuard,
  SidebarRefreshCoalescer,
  extractToolDocPath,
  hasSidebarRefreshWork,
  isAbortError,
  planToolSidebarRefresh,
  type SidebarRefreshPlan,
} from '../src/sidebar-refresh.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const TUTOR_APP_PATH = resolve(__dirname, '../src/tutor-app.ts');

interface Deferred<T> {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (reason?: unknown) => void;
}

function createDeferred<T>(): Deferred<T> {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

describe('planToolSidebarRefresh', () => {
  const baseDocs = [
    { path: 'concepts.md' },
    { path: 'progress.md' },
    { path: 'quiz.md' },
  ];

  it('skips all sidebar fetches for read-only tools', () => {
    assert.deepEqual(
      planToolSidebarRefresh({ name: 'list_documents' }, { docs: baseDocs, selectedDoc: 'concepts.md' }),
      { needsState: false, needsDocs: false, reloadSelectedDoc: false },
    );

    assert.deepEqual(
      planToolSidebarRefresh(
        { name: 'read_document', args: { path: 'concepts.md' }, result: { path: 'concepts.md' } },
        { docs: baseDocs, selectedDoc: 'concepts.md' },
      ),
      { needsState: false, needsDocs: false, reloadSelectedDoc: false },
    );
  });

  it('scopes update_skill_map and record_session_checkpoint to state, progress.md existence, and selection', () => {
    for (const toolName of ['update_skill_map', 'record_session_checkpoint']) {
      // progress.md already in docs, concepts.md selected -> only /api/state
      assert.deepEqual(
        planToolSidebarRefresh(
          { name: toolName },
          { docs: baseDocs, selectedDoc: 'concepts.md' },
        ),
        { needsState: true, needsDocs: false, reloadSelectedDoc: false },
      );

      // progress.md missing from docs, concepts.md selected -> /api/state + /api/docs
      assert.deepEqual(
        planToolSidebarRefresh(
          { name: toolName },
          { docs: [{ path: 'concepts.md' }], selectedDoc: 'concepts.md' },
        ),
        { needsState: true, needsDocs: true, reloadSelectedDoc: false },
      );

      // progress.md already in docs and currently selected -> /api/state + /api/doc
      assert.deepEqual(
        planToolSidebarRefresh(
          { name: toolName },
          { docs: baseDocs, selectedDoc: 'progress.md' },
        ),
        { needsState: true, needsDocs: false, reloadSelectedDoc: true },
      );

      // progress.md missing and currently selected -> /api/state + /api/docs + /api/doc
      assert.deepEqual(
        planToolSidebarRefresh(
          { name: toolName },
          { docs: [{ path: 'concepts.md' }], selectedDoc: 'progress.md' },
        ),
        { needsState: true, needsDocs: true, reloadSelectedDoc: true },
      );
    }
  });

  it('scopes create_document and edit_document to /api/docs and conditional /api/doc reload', () => {
    for (const toolName of ['create_document', 'edit_document']) {
      // Different path mutated while selectedDoc exists in docs -> skip /api/state and /api/doc
      assert.deepEqual(
        planToolSidebarRefresh(
          { name: toolName, args: { path: 'quiz.md' }, result: { path: 'quiz.md' } },
          { docs: baseDocs, selectedDoc: 'concepts.md' },
        ),
        { needsState: false, needsDocs: true, reloadSelectedDoc: false },
      );

      // Mutated path matches selectedDoc (including ./ normalization) -> reload selected doc
      assert.deepEqual(
        planToolSidebarRefresh(
          { name: toolName, args: { path: './concepts.md' } },
          { docs: baseDocs, selectedDoc: 'concepts.md' },
        ),
        { needsState: false, needsDocs: true, reloadSelectedDoc: true },
      );

      // selectedDoc is empty -> reload selected doc (will fall back to docs[0])
      assert.deepEqual(
        planToolSidebarRefresh(
          { name: toolName, result: { path: 'quiz.md' } },
          { docs: baseDocs, selectedDoc: '' },
        ),
        { needsState: false, needsDocs: true, reloadSelectedDoc: true },
      );

      // selectedDoc is not in docs -> reload selected doc
      assert.deepEqual(
        planToolSidebarRefresh(
          { name: toolName, result: { path: 'quiz.md' } },
          { docs: [{ path: 'progress.md' }], selectedDoc: 'concepts.md' },
        ),
        { needsState: false, needsDocs: true, reloadSelectedDoc: true },
      );

      // Tool message omits path -> conservatively reload selected doc
      assert.deepEqual(
        planToolSidebarRefresh(
          { name: toolName },
          { docs: baseDocs, selectedDoc: 'concepts.md' },
        ),
        { needsState: false, needsDocs: true, reloadSelectedDoc: true },
      );
    }
  });

  it('falls back to a full sidebar refresh for unknown or missing tool names', () => {
    assert.deepEqual(
      planToolSidebarRefresh(
        { name: 'future_backend_tool' },
        { docs: baseDocs, selectedDoc: 'concepts.md' },
      ),
      { needsState: true, needsDocs: true, reloadSelectedDoc: true },
    );

    assert.deepEqual(
      planToolSidebarRefresh({}, { docs: baseDocs, selectedDoc: 'concepts.md' }),
      { needsState: true, needsDocs: true, reloadSelectedDoc: true },
    );
  });

  it('extracts normalized paths preferring result.path over args.path', () => {
    assert.equal(
      extractToolDocPath({ args: { path: './notes\\a.md' }, result: { path: 'notes/a.md' } }),
      'notes/a.md',
    );
    assert.equal(extractToolDocPath({ args: { path: '././notes\\b.md' } }), 'notes/b.md');
    assert.equal(extractToolDocPath({ path: 'concepts.md' }), 'concepts.md');
    assert.equal(extractToolDocPath({ args: { path: '   ' } }), undefined);
  });
});

describe('SidebarRefreshCoalescer', () => {
  it('coalesces back-to-back tool plans into a single flush', async () => {
    const flushed: SidebarRefreshPlan[] = [];
    const coalescer = new SidebarRefreshCoalescer((plan) => flushed.push(plan), 10);

    coalescer.schedule({ needsState: true, needsDocs: false, reloadSelectedDoc: false });
    coalescer.schedule({ needsState: true, needsDocs: false, reloadSelectedDoc: false });

    assert.equal(flushed.length, 0);
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 25));

    assert.equal(flushed.length, 1);
    assert.deepEqual(flushed[0], {
      needsState: true,
      needsDocs: false,
      reloadSelectedDoc: false,
    });
  });

  it('merges heterogeneous plans and supports cancel()', async () => {
    const flushed: SidebarRefreshPlan[] = [];
    const coalescer = new SidebarRefreshCoalescer((plan) => flushed.push(plan), 10);

    coalescer.schedule({ needsState: true, needsDocs: false, reloadSelectedDoc: false });
    coalescer.schedule({ needsState: false, needsDocs: true, reloadSelectedDoc: true });
    coalescer.flushNow();

    assert.equal(flushed.length, 1);
    assert.deepEqual(flushed[0], {
      needsState: true,
      needsDocs: true,
      reloadSelectedDoc: true,
    });

    coalescer.schedule({ needsState: true, needsDocs: false, reloadSelectedDoc: false });
    coalescer.cancel();
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 25));
    assert.equal(flushed.length, 1);
  });
});

describe('LatestRequestGuard concurrency & stale-response protection', () => {
  it('keeps faster progress.md content when slower earlier concepts.md resolves later', async () => {
    const docGuard = new LatestRequestGuard();
    let selectedDoc = '';
    let selectedDocContent = '';

    const conceptsDeferred = createDeferred<{ ok: boolean; json: () => Promise<{ content: string }> }>();
    const progressDeferred = createDeferred<{ ok: boolean; json: () => Promise<{ content: string }> }>();
    const abortedSignals: string[] = [];

    const mockFetch = (path: string, signal: AbortSignal) => {
      signal.addEventListener('abort', () => {
        abortedSignals.push(path);
      });
      // Intentionally return deferred promises without rejecting on abort to verify
      // sequence guards also prevent out-of-order overwrites.
      return path === 'concepts.md' ? conceptsDeferred.promise : progressDeferred.promise;
    };

    const loadDoc = async (docPath: string) => {
      selectedDoc = docPath;
      const { seq, controller, signal } = docGuard.begin();
      try {
        const res = await mockFetch(docPath, signal);
        if (!res.ok || !docGuard.isCurrent(seq, signal)) return;
        const data = await res.json();
        if (!docGuard.isCurrent(seq, signal)) return;
        selectedDocContent = data.content;
      } catch (err) {
        if (signal.aborted || isAbortError(err) || !docGuard.isCurrent(seq, signal)) {
          return;
        }
        selectedDocContent = `Unable to load ${docPath}`;
      } finally {
        docGuard.finish(controller);
      }
    };

    const p1 = loadDoc('concepts.md');
    const p2 = loadDoc('progress.md');

    assert.deepEqual(abortedSignals, ['concepts.md']);

    // Faster second request resolves first
    progressDeferred.resolve({
      ok: true,
      json: async () => ({ content: '# Progress\nUpdated mastery' }),
    });
    await p2;
    assert.equal(selectedDoc, 'progress.md');
    assert.equal(selectedDocContent, '# Progress\nUpdated mastery');

    // Slower first request resolves later -> must be ignored
    conceptsDeferred.resolve({
      ok: true,
      json: async () => ({ content: '# Concepts\nStale content' }),
    });
    await p1;
    assert.equal(selectedDoc, 'progress.md');
    assert.equal(selectedDocContent, '# Progress\nUpdated mastery');
  });

  it('ignores AbortError silently while preserving real network error messages', async () => {
    const docGuard = new LatestRequestGuard();
    let selectedDocContent = '# Existing';

    const runLoad = async (docPath: string, fetcher: (signal: AbortSignal) => Promise<string>) => {
      const { seq, controller, signal } = docGuard.begin();
      try {
        const content = await fetcher(signal);
        if (!docGuard.isCurrent(seq, signal)) return;
        selectedDocContent = content;
      } catch (err) {
        if (signal.aborted || isAbortError(err) || !docGuard.isCurrent(seq, signal)) {
          return;
        }
        selectedDocContent = `Unable to load ${docPath}`;
      } finally {
        docGuard.finish(controller);
      }
    };

    // Aborted request rejects with AbortError -> must not overwrite selectedDocContent
    const first = runLoad(
      'concepts.md',
      (signal) =>
        new Promise((_res, rej) => {
          signal.addEventListener('abort', () => {
            const abortErr = new Error('The operation was aborted.');
            abortErr.name = 'AbortError';
            rej(abortErr);
          });
        }),
    );

    const second = runLoad('progress.md', async () => '# Progress');
    await Promise.all([first, second]);
    assert.equal(selectedDocContent, '# Progress');

    // Genuine network error on current request -> preserves user-visible error message
    await runLoad('broken.md', async () => {
      throw new TypeError('Failed to fetch');
    });
    assert.equal(selectedDocContent, 'Unable to load broken.md');
  });

  it('aborts in-flight requests and invalidates pending state on disconnect', () => {
    const stateGuard = new LatestRequestGuard();
    const docsGuard = new LatestRequestGuard();
    const docGuard = new LatestRequestGuard();

    const s = stateGuard.begin();
    const ds = docsGuard.begin();
    const d = docGuard.begin();

    stateGuard.abort();
    docsGuard.abort();
    docGuard.abort();

    assert.equal(s.signal.aborted, true);
    assert.equal(ds.signal.aborted, true);
    assert.equal(d.signal.aborted, true);
    assert.equal(stateGuard.isCurrent(s.seq, s.signal), false);
    assert.equal(docsGuard.isCurrent(ds.seq, ds.signal), false);
    assert.equal(docGuard.isCurrent(d.seq, d.signal), false);
  });
});

describe('Before-and-after request counts for a 4-tool turn', () => {
  it('cuts a 2-read + 2-wrap-up turn from 12 HTTP requests to 1 /api/state request', async () => {
    const docs = [{ path: 'concepts.md' }, { path: 'progress.md' }];
    const selectedDoc = 'concepts.md';
    const turnToolCalls: Array<Record<string, unknown>> = [
      { name: 'list_documents' },
      { name: 'read_document', args: { path: 'concepts.md' } },
      { name: 'update_skill_map', args: { topic: 'ontologies', subskills: [] } },
      { name: 'record_session_checkpoint', args: { summary: 'Done' } },
    ];

    // Baseline: unconditional refreshSidebar() on every tool call -> 3 HTTP calls per tool
    const baselineCounts = { state: 0, docs: 0, doc: 0 };
    for (const _call of turnToolCalls) {
      baselineCounts.state += 1;
      baselineCounts.docs += 1;
      baselineCounts.doc += 1;
    }
    assert.deepEqual(baselineCounts, { state: 4, docs: 4, doc: 4 });
    assert.equal(baselineCounts.state + baselineCounts.docs + baselineCounts.doc, 12);

    // Post-fix: scoped planning + coalescing
    const postFixCounts = { state: 0, docs: 0, doc: 0 };
    const coalescer = new SidebarRefreshCoalescer((plan) => {
      if (plan.needsState) postFixCounts.state += 1;
      if (plan.needsDocs) postFixCounts.docs += 1;
      if (plan.reloadSelectedDoc) postFixCounts.doc += 1;
    }, 10);

    for (const call of turnToolCalls) {
      const plan = planToolSidebarRefresh(call, { docs, selectedDoc });
      if (hasSidebarRefreshWork(plan)) {
        coalescer.schedule(plan);
      }
    }

    await new Promise((resolveDelay) => setTimeout(resolveDelay, 25));

    assert.deepEqual(postFixCounts, { state: 1, docs: 0, doc: 0 });
  });
});

describe('TutorApp regression guard', () => {
  it('ensures onToolCall uses planToolSidebarRefresh instead of unconditional refreshSidebar()', () => {
    const source = readFileSync(TUTOR_APP_PATH, 'utf8');
    const onToolCallMatch = source.match(/onToolCall:\s*\(msg\)\s*=>\s*\{([\s\S]*?)\n\s*\},/);
    assert.ok(onToolCallMatch, 'Expected to find onToolCall handler in web/src/tutor-app.ts');
    const handlerBody = onToolCallMatch[1];

    assert.equal(
      handlerBody.includes('refreshSidebar('),
      false,
      'onToolCall must not call refreshSidebar() unconditionally',
    );
    assert.equal(
      handlerBody.includes('planToolSidebarRefresh('),
      true,
      'onToolCall must plan scoped sidebar refreshes via planToolSidebarRefresh()',
    );
    assert.equal(
      handlerBody.includes('toolRefreshCoalescer.schedule('),
      true,
      'onToolCall must schedule coalesced refreshes via toolRefreshCoalescer',
    );
  });
});
