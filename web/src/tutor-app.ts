import { LiveSessionController } from '@ghchinoy/livebridge/lit';
import { css, html, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import '@ghchinoy/lustrous-lit/components/lustrous-badge';
import '@ghchinoy/lustrous-lit/components/lustrous-banner';
import '@ghchinoy/lustrous-lit/components/lustrous-box';
import '@ghchinoy/lustrous-lit/components/lustrous-button';
import '@ghchinoy/lustrous-lit/components/lustrous-collapsible-card';
import '@ghchinoy/lustrous-lit/components/lustrous-elicitation';
import type {
  LustrousElicitationItem,
  LustrousElicitationSelectEvent,
} from '@ghchinoy/lustrous-lit/components/lustrous-elicitation';
import '@ghchinoy/lustrous-lit/components/lustrous-flex';
import '@ghchinoy/lustrous-lit/components/lustrous-icon';
import '@ghchinoy/lustrous-lit/components/lustrous-icon-button';
import '@ghchinoy/lustrous-lit/components/lustrous-live-region';
import '@ghchinoy/lustrous-lit/components/lustrous-progress-bar';
import '@ghchinoy/lustrous-lit/components/lustrous-scrollable-box';
import type { LustrousScrollableBox } from '@ghchinoy/lustrous-lit/components/lustrous-scrollable-box';
import '@ghchinoy/lustrous-lit/components/lustrous-segmented-control';
import '@ghchinoy/lustrous-lit/components/lustrous-text';
import '@ghchinoy/lustrous-lit/components/lustrous-text-input';
import {
  LustrousElement,
  lustrousBase,
  lustrousFocusRing,
  lustrousType,
  readLustrousThemePreference,
  setLustrousTheme,
  type LustrousThemePreference,
} from '@ghchinoy/lustrous-lit/theme';
import {
  LatestRequestGuard,
  SidebarRefreshCoalescer,
  hasSidebarRefreshWork,
  isAbortError,
  planToolSidebarRefresh,
  type SidebarRefreshPlan,
} from './sidebar-refresh';

interface TutorInfo {
  model: string;
  voice: string;
  topic: string;
  backend: string;
}

interface Subskill {
  name: string;
  level: number;
  focus?: boolean;
  notes?: string;
}

interface SessionRecord {
  timestamp: string;
  summary: string;
  nextFocus?: string;
  overallAfter: number;
}

interface TopicState {
  topicSlug: string;
  skillMap: { topic: string; overall: number; subskills: Subskill[] };
  sessions: SessionRecord[];
}

interface DocEntry {
  path: string;
  size: number;
}

const THEME_STORAGE_KEY = 'socratic.tutor.theme';

const QUICK_COMMANDS: ReadonlyArray<LustrousElicitationItem & { command: string }> = [
  { label: 'Show progress', icon: 'trendingUp', command: 'show progress' },
  { label: 'Harder', icon: 'arrowUpward', command: 'harder' },
  { label: 'Easier', icon: 'arrowDownward', command: 'easier' },
  { label: 'Save checkpoint', icon: 'bookmark', command: 'save state' },
];

@customElement('tutor-app')
export class TutorApp extends LustrousElement {
  static override styles = [
    lustrousBase,
    lustrousFocusRing,
    css`
      :host {
        display: block;
        min-height: 100vh;
      }

      .shell {
        max-width: 1240px;
        margin-inline: auto;
        padding: var(--lustrous-space-l);
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-l);
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: var(--lustrous-space-m);
      }

      .cluster {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: var(--lustrous-space-s);
      }

      .grid {
        display: grid;
        grid-template-columns: minmax(0, 1.35fr) minmax(320px, 1fr);
        gap: var(--lustrous-space-l);
        align-items: start;
      }

      .card {
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-m);
        padding: var(--lustrous-space-l);
        border: 1px solid var(--lustrous-color-outline-variant);
        border-radius: var(--lustrous-radius-xl);
        background-color: var(--lustrous-color-surface-bright);
        box-shadow: var(--lustrous-elevation-level1);
      }

      .sidebar {
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-m);
      }

      .transcript-pane {
        height: 420px;
      }

      .transcript-list {
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-s);
      }

      .turn {
        max-width: 88%;
        align-self: flex-start;
        overflow-wrap: anywhere;
      }

      .turn.user {
        align-self: flex-end;
      }

      .turn.tool {
        max-width: 100%;
        align-self: stretch;
      }

      .turn-tool-text {
        font-family: var(--lustrous-font-code);
        ${lustrousType('body-small')}
        white-space: pre-wrap;
      }

      .prompt-form {
        display: flex;
        align-items: flex-end;
        gap: var(--lustrous-space-s);
      }

      .prompt-field {
        flex: 1 1 auto;
        min-width: 0;
      }

      .skill-row {
        display: flex;
        flex-direction: column;
        gap: var(--lustrous-space-xs);
        padding: var(--lustrous-space-s);
        border: 1px solid var(--lustrous-color-outline-variant);
        border-radius: var(--lustrous-radius-m);
      }

      .doc-chips {
        display: flex;
        flex-wrap: wrap;
        gap: var(--lustrous-space-xs);
      }

      .doc-chip {
        display: inline-flex;
        align-items: center;
        gap: var(--lustrous-space-xs);
        padding: var(--lustrous-space-xs) var(--lustrous-space-s);
        border: 1px solid var(--lustrous-color-outline-variant);
        border-radius: var(--lustrous-radius-full);
        background-color: var(--lustrous-color-surface);
        color: var(--lustrous-color-on-surface);
        cursor: pointer;
        ${lustrousType('body-small')}
      }

      .doc-chip.selected {
        border-color: var(--lustrous-color-primary);
        background-color: var(--lustrous-color-accent-container);
        color: var(--lustrous-color-on-accent-container);
      }

      .doc-preview {
        margin: 0;
        padding: var(--lustrous-space-s);
        max-height: 240px;
        font-family: var(--lustrous-font-code);
        ${lustrousType('body-small')}
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }

      @media (max-width: 959.98px) {
        .grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }

      @media (forced-colors: active) {
        .card,
        .skill-row,
        .doc-chip {
          border-color: CanvasText;
        }
      }
    `,
  ];

  private readonly live = new LiveSessionController(this, { mode: 'audio' });

  @state() private info: TutorInfo | null = null;
  @state() private topicState: TopicState | null = null;
  @state() private docs: DocEntry[] = [];
  @state() private selectedDoc = 'concepts.md';
  @state() private selectedDocContent = '';
  @state() private promptDraft = '';
  @state() private warningMessage = '';
  @state() private announcement = '';
  @state() private announcementSeq = 0;
  @state() private theme: LustrousThemePreference = 'system';

  private lastTranscriptKey = '';
  private readonly stateGuard = new LatestRequestGuard();
  private readonly docsGuard = new LatestRequestGuard();
  private readonly docGuard = new LatestRequestGuard();
  private readonly toolRefreshCoalescer = new SidebarRefreshCoalescer((plan) => {
    void this.executeRefreshPlan(plan);
  });

  override connectedCallback(): void {
    super.connectedCallback();
    this.theme = readLustrousThemePreference(THEME_STORAGE_KEY, 'system');
    setLustrousTheme(this.theme, { storageKey: THEME_STORAGE_KEY });
    this.live.session.addEventListener('warning', this.handleWarning);
    void this.bootstrap();
  }

  override disconnectedCallback(): void {
    this.toolRefreshCoalescer.cancel();
    this.stateGuard.abort();
    this.docsGuard.abort();
    this.docGuard.abort();
    this.live.session.removeEventListener('warning', this.handleWarning);
    super.disconnectedCallback();
  }

  protected override updated(): void {
    const t = this.live.transcript;
    const key = `${t.length}:${t.at(-1)?.text.length ?? 0}`;
    if (key !== this.lastTranscriptKey) {
      this.lastTranscriptKey = key;
      const scroller = this.renderRoot.querySelector<LustrousScrollableBox>(
        '.transcript-pane',
      )?.scrollElement;
      if (scroller) {
        scroller.scrollTop = scroller.scrollHeight;
      }
    }
  }

  private announce(msg: string): void {
    if (!msg.trim()) return;
    this.announcement = msg;
    this.announcementSeq += 1;
  }

  private handleWarning = (e: Event): void => {
    const msg = String((e as CustomEvent<string>).detail ?? '');
    if (msg) {
      this.warningMessage = msg;
      this.announce(msg);
    }
  };

  private async bootstrap(): Promise<void> {
    try {
      const res = await fetch('/api/info');
      if (res.ok) this.info = (await res.json()) as TutorInfo;
    } catch {
      // ignore initial info error
    }
    await this.refreshSidebar();
  }

  private async refreshSidebar(): Promise<void> {
    this.toolRefreshCoalescer.cancel();
    await Promise.all([this.refreshState(), this.refreshDocs({ reloadSelected: true })]);
  }

  private async executeRefreshPlan(plan: SidebarRefreshPlan): Promise<void> {
    const tasks: Promise<void>[] = [];
    if (plan.needsState) {
      tasks.push(this.refreshState());
    }
    if (plan.needsDocs) {
      tasks.push(this.refreshDocs({ reloadSelected: plan.reloadSelectedDoc }));
    } else if (plan.reloadSelectedDoc && this.selectedDoc) {
      tasks.push(this.loadDoc(this.selectedDoc));
    }
    if (tasks.length > 0) {
      await Promise.all(tasks);
    }
  }

  private async refreshState(): Promise<void> {
    const { seq, controller, signal } = this.stateGuard.begin();
    try {
      const res = await fetch('/api/state', { signal });
      if (!res.ok || !this.stateGuard.isCurrent(seq, signal)) return;
      const nextState = (await res.json()) as TopicState;
      if (!this.stateGuard.isCurrent(seq, signal)) return;
      this.topicState = nextState;
    } catch (err) {
      if (signal.aborted || isAbortError(err)) return;
      // ignore refresh error
    } finally {
      this.stateGuard.finish(controller);
    }
  }

  private async refreshDocs(options?: { reloadSelected?: boolean }): Promise<void> {
    const reloadSelected = options?.reloadSelected ?? true;
    const { seq, controller, signal } = this.docsGuard.begin();
    let targetToLoad = '';
    try {
      const res = await fetch('/api/docs', { signal });
      if (!res.ok || !this.docsGuard.isCurrent(seq, signal)) return;
      const docs = (await res.json()) as DocEntry[];
      if (!this.docsGuard.isCurrent(seq, signal)) return;
      this.docs = docs;
      const hasSelected =
        this.selectedDoc !== '' && docs.some((d) => d.path === this.selectedDoc);
      const target = hasSelected ? this.selectedDoc : (docs[0]?.path ?? '');
      if (target && (reloadSelected || !hasSelected)) {
        targetToLoad = target;
      }
    } catch (err) {
      if (signal.aborted || isAbortError(err)) return;
      // ignore refresh error
    } finally {
      this.docsGuard.finish(controller);
    }
    if (targetToLoad && this.docsGuard.isCurrent(seq, signal)) {
      await this.loadDoc(targetToLoad);
    }
  }

  private async loadDoc(docPath: string): Promise<void> {
    this.selectedDoc = docPath;
    const { seq, controller, signal } = this.docGuard.begin();
    try {
      const res = await fetch(`/api/doc?path=${encodeURIComponent(docPath)}`, { signal });
      if (!res.ok || !this.docGuard.isCurrent(seq, signal)) return;
      const data = (await res.json()) as { content: string };
      if (!this.docGuard.isCurrent(seq, signal)) return;
      this.selectedDocContent = data.content;
    } catch (err) {
      if (signal.aborted || isAbortError(err) || !this.docGuard.isCurrent(seq, signal)) {
        return;
      }
      this.selectedDocContent = `Unable to load ${docPath}`;
    } finally {
      this.docGuard.finish(controller);
    }
  }

  private async connectTutor(): Promise<void> {
    this.warningMessage = '';
    this.announce('Connecting to Socratic tutor.');
    await this.live.connect({
      mode: 'audio',
      endpoint: '/ws/live',
      sessionResumption: true,
      autoStartMic: true,
      onToolCall: (msg) => {
        const name = typeof msg.name === 'string' ? msg.name : '';
        if (name) this.announce(`Tool completed: ${name.replace(/_/g, ' ')}.`);
        const plan = planToolSidebarRefresh(msg, {
          docs: this.docs,
          selectedDoc: this.selectedDoc,
        });
        if (hasSidebarRefreshWork(plan)) {
          this.toolRefreshCoalescer.schedule(plan);
        }
      },
      onDisconnected: () => {
        this.announce('Tutor session ended.');
        void this.refreshSidebar();
      },
    });
  }

  private endSession(): void {
    if (this.live.isConnected) {
      this.announce('Wrapping up session and saving progress.');
      this.live.terminate();
    }
  }

  private sendPrompt(): void {
    const text = this.promptDraft.trim();
    if (!text) return;
    if (this.live.sendText(text)) {
      this.promptDraft = '';
    }
  }

  private handleQuickCommand(e: LustrousElicitationSelectEvent): void {
    const item = QUICK_COMMANDS[e.detail.index];
    if (!item) return;
    this.live.sendText(item.command);
    this.announce(`Sent command: ${item.label}.`);
  }

  private handleThemeChange(e: CustomEvent<{ value: string }>): void {
    const val = e.detail.value;
    if (val === 'system' || val === 'light' || val === 'dark') {
      this.theme = val;
      setLustrousTheme(val, { storageKey: THEME_STORAGE_KEY });
    }
  }

  protected override render() {
    const active = this.live.isConnected && !this.live.isTerminating;
    const busy = this.live.isConnected || this.live.isTerminating;
    const subskills = this.topicState?.skillMap?.subskills ?? [];
    const overall = this.topicState?.skillMap?.overall ?? 0;
    const sessions = this.topicState?.sessions ?? [];
    const themeOptions = [
      { value: 'system', label: 'System', icon: 'contrast' as const },
      { value: 'light', label: 'Light', icon: 'lightMode' as const },
      { value: 'dark', label: 'Dark', icon: 'darkMode' as const },
    ];

    return html`
      <lustrous-live-region
        region-role="status"
        .message=${this.announcement}
        .announcementKey=${String(this.announcementSeq)}
        clear-after-ms="5000"
        @lustrous-clear=${() => {
          this.announcement = '';
        }}
      ></lustrous-live-region>

      <div class="shell">
        <header class="header">
          <div class="cluster">
            <lustrous-icon name="psychology" size="m" tone="primary"></lustrous-icon>
            <lustrous-text variant="headline-medium" heading="1">
              Socratic Live Tutor
            </lustrous-text>
            <lustrous-badge tone="cobalt" icon="autoAwesome">
              ${this.info?.model || 'gemini-live-1'}
            </lustrous-badge>
            <lustrous-badge tone="default" icon="tts">
              ${this.info?.voice || 'Fola'}
            </lustrous-badge>
            <lustrous-badge tone=${active ? 'positive' : 'default'}>
              ${this.live.status}
            </lustrous-badge>
          </div>

          <lustrous-segmented-control
            label="Color theme"
            size="s"
            .options=${themeOptions}
            .value=${this.theme}
            @lustrous-change=${this.handleThemeChange}
          ></lustrous-segmented-control>
        </header>

        <main class="grid">
          <section class="card" aria-label="Live conversation">
            <lustrous-flex align="center" justify="space-between" gap="s" wrap="wrap">
              <lustrous-text variant="headline-small" heading="2">
                Live Conversation
              </lustrous-text>
              <lustrous-badge tone="accent" icon="folder">
                ${this.info?.topic || 'ontologies'}
              </lustrous-badge>
            </lustrous-flex>

            <lustrous-flex gap="s" wrap="wrap">
              <lustrous-button
                variant="accent"
                icon="play"
                ?disabled=${busy}
                @click=${() => void this.connectTutor()}
              >
                Connect Tutor
              </lustrous-button>
              <lustrous-button
                variant="outline"
                icon=${this.live.isRecording ? 'mic' : 'micOff'}
                ?disabled=${!active}
                @click=${() => void this.live.toggleMic()}
              >
                ${this.live.isRecording ? 'Mute Mic' : 'Unmute Mic'}
              </lustrous-button>
              <lustrous-button
                variant="outline"
                icon="stop"
                ?disabled=${!active}
                @click=${() => this.endSession()}
              >
                End Session
              </lustrous-button>
            </lustrous-flex>

            ${this.warningMessage
              ? html`
                  <lustrous-banner
                    variant="warning"
                    icon="warning"
                    dismissible
                    description=${this.warningMessage}
                    @lustrous-close-request=${() => {
                      this.warningMessage = '';
                    }}
                  ></lustrous-banner>
                `
              : nothing}

            <lustrous-scrollable-box
              class="transcript-pane"
              scrim="both"
              label="Conversation transcript"
              background="surface-dim"
              border
              border-radius="l"
              padding="m"
            >
              <div
                class="transcript-list"
                role="log"
                aria-label="Conversation transcript"
                aria-relevant="additions text"
              >
                ${this.live.transcript.length === 0
                  ? html`
                      <lustrous-text variant="body-small" muted>
                        Click <strong>Connect Tutor</strong> to start a live Socratic voice session
                        grounded in your starter notes.
                      </lustrous-text>
                    `
                  : this.live.transcript.map((turn) => {
                      const text = turn.text.trimStart();
                      const bg =
                        turn.type === 'user'
                          ? 'primary-container'
                          : turn.type === 'tool'
                            ? 'code'
                            : 'surface-container';
                      return html`
                        <lustrous-box
                          class="turn ${turn.type}"
                          padding="s"
                          padding-inline="m"
                          border-radius="m"
                          background=${bg}
                          ?border=${turn.type === 'tool'}
                        >${turn.type === 'tool'
                            ? html`<span class="turn-tool-text">${text}</span>`
                            : html`<lustrous-text variant="body-medium" wrap="pre-wrap" block>${text}</lustrous-text>`}</lustrous-box>
                      `;
                    })}
              </div>
            </lustrous-scrollable-box>

            <form
              class="prompt-form"
              @submit=${(e: Event) => {
                e.preventDefault();
                this.sendPrompt();
              }}
            >
              <div class="prompt-field">
                <lustrous-text-input
                  size="s"
                  aria-label="Message to tutor"
                  placeholder="Speak or type (e.g. 'Quiz me on OWL vs SHACL')"
                  .value=${this.promptDraft}
                  ?disabled=${!active}
                  @input=${(e: Event) => {
                    this.promptDraft = (e.currentTarget as HTMLInputElement).value;
                  }}
                ></lustrous-text-input>
              </div>
              <lustrous-button
                type="submit"
                variant="accent"
                size="s"
                icon="send"
                ?disabled=${!active || !this.promptDraft.trim()}
              >
                Send
              </lustrous-button>
            </form>

            ${active
              ? html`
                  <lustrous-elicitation
                    variant="multiple"
                    heading="Quick Socratic commands"
                    .items=${QUICK_COMMANDS}
                    @lustrous-select=${this.handleQuickCommand}
                  ></lustrous-elicitation>
                `
              : nothing}
          </section>

          <aside class="sidebar" aria-label="Skill map and documents">
            <lustrous-collapsible-card
              heading="Skill Map"
              icon="trendingUp"
              badge="${overall}%"
              badge-tone="cobalt"
              open
            >
              <lustrous-flex direction="column" gap="s">
                ${subskills.length === 0
                  ? html`
                      <lustrous-text variant="body-small" muted>
                        Run a short diagnostic with your tutor to populate your 0–5 skill map.
                      </lustrous-text>
                    `
                  : subskills.map(
                      (sk) => html`
                        <div class="skill-row">
                          <lustrous-flex align="center" justify="space-between" gap="xs">
                            <lustrous-text variant="body-small-emphasized">${sk.name}</lustrous-text>
                            <lustrous-flex align="center" gap="xs">
                              ${sk.focus
                                ? html`<lustrous-badge tone="accent" icon="star" size="s">Focus</lustrous-badge>`
                                : nothing}
                              <lustrous-badge tone="default" size="s">${sk.level}/5</lustrous-badge>
                            </lustrous-flex>
                          </lustrous-flex>
                          <lustrous-progress-bar
                            .value=${sk.level * 20}
                            label="${sk.name} mastery"
                          ></lustrous-progress-bar>
                        </div>
                      `,
                    )}
                ${sessions.length > 0
                  ? html`
                      <lustrous-text variant="caption" muted>
                        Last checkpoint: ${sessions[sessions.length - 1].summary}
                      </lustrous-text>
                    `
                  : nothing}
              </lustrous-flex>
            </lustrous-collapsible-card>

            <lustrous-collapsible-card
              heading="Workspace Documents"
              icon="docs"
              badge="${this.docs.length}"
              badge-tone="default"
              open
            >
              <lustrous-icon-button
                slot="actions"
                icon="refresh"
                size="s"
                variant="on-surface-variant"
                aria-label="Refresh workspace documents"
                @click=${() => void this.refreshDocs()}
              ></lustrous-icon-button>

              <lustrous-flex direction="column" gap="s">
                <div class="doc-chips" role="group" aria-label="Topic documents">
                  ${this.docs.map(
                    (doc) => html`
                      <button
                        type="button"
                        class="doc-chip focus-ring ${doc.path === this.selectedDoc ? 'selected' : ''}"
                        aria-pressed=${doc.path === this.selectedDoc ? 'true' : 'false'}
                        @click=${() => void this.loadDoc(doc.path)}
                      >
                        <lustrous-icon name="note" size="xs"></lustrous-icon>
                        <span>${doc.path}</span>
                      </button>
                    `,
                  )}
                </div>

                ${this.selectedDoc
                  ? html`
                      <lustrous-scrollable-box
                        label="Document preview"
                        background="surface-dim"
                        border
                        border-radius="m"
                      >
                        <pre class="doc-preview">${this.selectedDocContent}</pre>
                      </lustrous-scrollable-box>
                    `
                  : nothing}
              </lustrous-flex>
            </lustrous-collapsible-card>
          </aside>
        </main>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tutor-app': TutorApp;
  }
}
