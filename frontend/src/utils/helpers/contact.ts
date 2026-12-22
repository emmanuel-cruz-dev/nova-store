import { MAX_PER_DAY, RATE_LIMIT_KEY } from "../../constants";

type Entry = { date: string; count: number };

const today = () => new Date().toISOString().slice(0, 10);

function read(): Entry {
  try {
    const raw = localStorage.getItem(RATE_LIMIT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Entry;
      if (parsed.date === today()) return parsed;
    }
  } catch {
    /* localStorage not available */
  }
  return { date: today(), count: 0 };
}

export function canSendMessage(): boolean {
  return read().count < MAX_PER_DAY;
}

export function registerSentMessage(): void {
  try {
    const entry = read();
    localStorage.setItem(
      RATE_LIMIT_KEY,
      JSON.stringify({ ...entry, count: entry.count + 1 })
    );
  } catch {
    /* noop */
  }
}
