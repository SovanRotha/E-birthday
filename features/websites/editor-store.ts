import { ApiError } from "@/lib/api/error";
import { websiteService } from "@/services/website-service";
import type { Website } from "@/types/website";

/** One value the owner changed. A newer edit with the same key takes its place. */
export interface Edit {
  key: string;
  /** Shows the change right away. */
  apply: (website: Website) => Website;
  /** Saves it. May return values that the server worked out from it. */
  send: (id: number) => Promise<Partial<Website> | void>;
}

export interface EditorState {
  website: Website;
  status: "saved" | "saving" | "problem";
  /** Why the last save failed, in words for the owner. */
  problem: string | null;
  /** Fields holding something that can't be saved yet. */
  invalid: ReadonlySet<string>;
}

/** Long enough to finish a word, short enough to feel immediate. */
const SAVE_AFTER = 800;
const RETRY_AFTER = 8000;

/** Worth trying again without the owner doing anything. */
const isTemporary = ({ status }: ApiError) => status === 0 || status === 429 || status >= 500;

/**
 * Holds the website being edited and saves changes in the background.
 *
 * Everything that talks to the server about the website's state runs one at a
 * time, so an older answer can never overwrite newer work. An edit stays in
 * `waiting` until the server has confirmed exactly that edit.
 */
export class EditorStore {
  private state: EditorState;
  private readonly id: number;
  private readonly waiting = new Map<string, Edit>();
  private readonly listeners = new Set<() => void>();
  private timer: ReturnType<typeof setTimeout> | undefined;
  private last: Promise<unknown> = Promise.resolve();

  constructor(website: Website) {
    this.id = website.id;
    this.state = { website, status: "saved", problem: null, invalid: new Set() };
  }

  getState = () => this.state;

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => void this.listeners.delete(listener);
  };

  hasUnsaved = () => this.waiting.size > 0;

  edit = (edit: Edit) => {
    this.waiting.set(edit.key, edit);
    this.set({ website: edit.apply(this.state.website), status: "saving", problem: null });
    this.sendAfter(SAVE_AFTER);
  };

  /** Marks a field as unusable. Its last value isn't saved, so half-deleted text never goes live. */
  setInvalid = (key: string, isInvalid: boolean) => {
    if (this.state.invalid.has(key) !== isInvalid) {
      const invalid = new Set(this.state.invalid);
      if (isInvalid) invalid.add(key);
      else invalid.delete(key);
      this.set({ invalid });
    }
    if (isInvalid) this.discard(key);
  };

  /** Drops an edit that was not saved yet and shows the saved value again. */
  discard = (key: string) => {
    if (!this.waiting.delete(key)) return;
    void this.flush();
    // Without a connection the screen keeps the dropped value until the next refresh.
    this.refresh().catch(() => {});
  };

  /** Shows the expected result of an action that is saved on its own. */
  expect = (expected: (website: Website) => Website) => this.set({ website: expected(this.state.website) });

  /** Saves everything now. False when something could not be saved. */
  flush = (): Promise<boolean> => {
    clearTimeout(this.timer);
    return this.inTurn(() => this.sendWaiting());
  };

  /** Loads the saved state again, keeping edits that are still on their way. */
  refresh = (): Promise<void> =>
    this.inTurn(async () => {
      const saved = await websiteService.get(this.id);
      this.set({ website: [...this.waiting.values()].reduce((website, { apply }) => apply(website), saved) });
    });

  private async sendWaiting(): Promise<boolean> {
    let failure: ApiError | null = null;

    for (const key of [...this.waiting.keys()]) {
      const edit = this.waiting.get(key);
      if (!edit) continue;
      try {
        const derived = await edit.send(this.id);
        // Typing may have gone on in the meantime; that newer edit still has to be sent.
        if (this.waiting.get(key) === edit) this.waiting.delete(key);
        if (derived) this.set({ website: { ...this.state.website, ...derived } });
      } catch (error) {
        if (!(error instanceof ApiError)) throw error;
        failure = error;
        if (error.status === 401 || isTemporary(error)) break;
      }
    }

    this.set({
      status: failure ? "problem" : this.waiting.size > 0 ? "saving" : "saved",
      problem: failure && explain(failure),
    });
    if (failure && isTemporary(failure)) this.sendAfter(RETRY_AFTER);
    return failure === null;
  }

  private sendAfter(delay: number) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.flush(), delay);
  }

  private inTurn<T>(task: () => Promise<T>): Promise<T> {
    const run = this.last.then(task);
    this.last = run.catch(() => {});
    return run;
  }

  private set(change: Partial<EditorState>) {
    this.state = { ...this.state, ...change };
    this.listeners.forEach((listener) => listener());
  }
}

function explain(error: ApiError): string {
  if (error.status === 401) return "You were signed out. Sign in again in another tab, then try again.";
  return Object.values(error.fields)[0] ?? error.message;
}
