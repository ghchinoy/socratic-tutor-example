export interface SidebarRefreshPlan {
  needsState: boolean;
  needsDocs: boolean;
  reloadSelectedDoc: boolean;
}

export interface SidebarRefreshContext {
  docs: ReadonlyArray<{ path: string }>;
  selectedDoc: string;
}

export interface RequestGuardToken {
  seq: number;
  controller: AbortController;
  signal: AbortSignal;
}

const PROGRESS_DOC_PATH = 'progress.md';

const READ_ONLY_TOOLS = new Set<string>(['list_documents', 'read_document']);
const STATE_TOOLS = new Set<string>(['update_skill_map', 'record_session_checkpoint']);
const DOCUMENT_TOOLS = new Set<string>(['create_document', 'edit_document']);

function asRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return null;
}

function normalizeWorkspacePath(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const normalized = trimmed.replace(/\\/g, '/').replace(/^(\.\/)+/, '');
  return normalized || undefined;
}

export function extractToolDocPath(msg: Record<string, unknown>): string | undefined {
  const result = asRecord(msg.result);
  const fromResult = normalizeWorkspacePath(result?.path);
  if (fromResult) return fromResult;

  const args = asRecord(msg.args);
  const fromArgs = normalizeWorkspacePath(args?.path);
  if (fromArgs) return fromArgs;

  return normalizeWorkspacePath(msg.path);
}

export function emptySidebarRefreshPlan(): SidebarRefreshPlan {
  return {
    needsState: false,
    needsDocs: false,
    reloadSelectedDoc: false,
  };
}

export function fullSidebarRefreshPlan(): SidebarRefreshPlan {
  return {
    needsState: true,
    needsDocs: true,
    reloadSelectedDoc: true,
  };
}

export function hasSidebarRefreshWork(plan: SidebarRefreshPlan): boolean {
  return plan.needsState || plan.needsDocs || plan.reloadSelectedDoc;
}

export function mergeSidebarRefreshPlans(
  a: SidebarRefreshPlan,
  b: SidebarRefreshPlan,
): SidebarRefreshPlan {
  return {
    needsState: a.needsState || b.needsState,
    needsDocs: a.needsDocs || b.needsDocs,
    reloadSelectedDoc: a.reloadSelectedDoc || b.reloadSelectedDoc,
  };
}

/**
 * Classifies a backend tool call message by its workspace side effects from
 * `tutor/tools.go` and returns the minimal sidebar refresh plan required.
 */
export function planToolSidebarRefresh(
  msg: Record<string, unknown>,
  ctx: SidebarRefreshContext,
): SidebarRefreshPlan {
  const name = typeof msg.name === 'string' ? msg.name.trim() : '';

  if (READ_ONLY_TOOLS.has(name)) {
    return emptySidebarRefreshPlan();
  }

  if (STATE_TOOLS.has(name)) {
    const hasProgressDoc = ctx.docs.some((doc) => doc.path === PROGRESS_DOC_PATH);
    return {
      needsState: true,
      needsDocs: !hasProgressDoc,
      reloadSelectedDoc: ctx.selectedDoc === PROGRESS_DOC_PATH,
    };
  }

  if (DOCUMENT_TOOLS.has(name)) {
    const affectedPath = extractToolDocPath(msg);
    const hasSelectedDoc =
      ctx.selectedDoc !== '' && ctx.docs.some((doc) => doc.path === ctx.selectedDoc);
    const reloadSelectedDoc =
      !affectedPath || affectedPath === ctx.selectedDoc || !hasSelectedDoc;
    return {
      needsState: false,
      needsDocs: true,
      reloadSelectedDoc,
    };
  }

  // Fallback for unrecognized or missing tool names so future tools stay in sync.
  return fullSidebarRefreshPlan();
}

export function isAbortError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  return (err as { name?: unknown }).name === 'AbortError';
}

/**
 * Coalesces bursts of tool-triggered refresh plans into a single flush window.
 */
export class SidebarRefreshCoalescer {
  private pending: SidebarRefreshPlan = emptySidebarRefreshPlan();
  private timer: ReturnType<typeof setTimeout> | null = null;
  private readonly onFlush: (plan: SidebarRefreshPlan) => void;
  private readonly delayMs: number;

  constructor(onFlush: (plan: SidebarRefreshPlan) => void, delayMs = 30) {
    this.onFlush = onFlush;
    this.delayMs = delayMs;
  }

  schedule(plan: SidebarRefreshPlan): void {
    if (!hasSidebarRefreshWork(plan)) return;
    this.pending = mergeSidebarRefreshPlans(this.pending, plan);
    if (this.timer !== null) return;
    this.timer = setTimeout(() => {
      this.flushNow();
    }, this.delayMs);
  }

  flushNow(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    const plan = this.pending;
    this.pending = emptySidebarRefreshPlan();
    if (hasSidebarRefreshWork(plan)) {
      this.onFlush(plan);
    }
  }

  cancel(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.pending = emptySidebarRefreshPlan();
  }
}

/**
 * Guards a single async resource with an AbortController and monotonic
 * sequence counter so stale or aborted responses never overwrite newer state.
 */
export class LatestRequestGuard {
  private controller: AbortController | null = null;
  private seq = 0;

  begin(): RequestGuardToken {
    if (this.controller) {
      this.controller.abort();
    }
    this.seq += 1;
    const controller = new AbortController();
    this.controller = controller;
    return {
      seq: this.seq,
      controller,
      signal: controller.signal,
    };
  }

  isCurrent(seq: number, signal: AbortSignal): boolean {
    return seq === this.seq && !signal.aborted;
  }

  finish(controller: AbortController): void {
    if (this.controller === controller) {
      this.controller = null;
    }
  }

  abort(): void {
    this.seq += 1;
    if (this.controller) {
      this.controller.abort();
      this.controller = null;
    }
  }
}
