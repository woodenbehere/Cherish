/* The shape of Cherish's saved data (localStorage key "cherish-v1"), for autocomplete in VS Code.
   The build ignores this file. Screenshots are not in here: they live in IndexedDB ("cherish-media"),
   and a day only keeps their ids. */

/** One of the six 1–5 scores; missing or null when not scored. */
type Score = 1 | 2 | 3 | 4 | 5 | null;

/** One day's entry, keyed by "YYYY-MM-DD" in AppState.days. Every field is optional. */
interface Day {
  seen?: Score; felt?: Score; appreciated?: Score;
  connection?: Score; tone?: Score; patience?: Score;
  showed?: string; wins?: string; struggles?: string; triggers?: string; handled?: string;
  her?: string; journal?: string;
  /** what he means to do for her tomorrow */
  intention?: string;
  /** set the NEXT day, on this day's entry: did he follow through on this day's intention? */
  kept?: 'yes' | 'partly' | 'no' | null;
  flagged?: boolean;
  /** ids of screenshots in IndexedDB */
  photos?: string[];
  /** Date.now() of the last change */
  updated?: number;
}

interface Topic { id: string; text: string; created: string; from: string | null; done: boolean; doneOn?: string | null; }
interface Homework { text: string; done: boolean; }
interface Session { id: string; date: string; takeaways: string; homework: Homework[]; focus: string; }

interface Settings {
  /** 0 = Sunday … 6 = Saturday */
  sessionDay: number;
  /** "HH:MM", 24-hour */
  sessionTime: string;
  therapist: string;
  /** SHA-256 of "cherish:" + PIN, or null for no PIN */
  pinHash: string | null;
  /** seconds away before it locks again */
  relock: number;
  theme: 'auto' | 'light' | 'dark';
  lastBackup: number | null;
  /** the date a session-day notification was last shown */
  lastNotified: string | null;
}

interface AppState {
  days: Record<string, Day>;
  topics: Topic[];
  sessions: Session[];
  /** achievement id → date earned */
  achievements: Record<string, string>;
  settings: Settings;
}

/** A screenshot, in IndexedDB "cherish-media" / "photos". */
interface Photo { id: string; date: string; data: string; caption: string; created: number; }
