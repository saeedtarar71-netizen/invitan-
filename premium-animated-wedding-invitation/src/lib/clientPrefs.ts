import { useSyncExternalStore } from "react";
import type { Lang } from "./i18n";

/**
 * Tiny external stores for browser-only preferences. Using
 * `useSyncExternalStore` keeps server and client snapshots explicit, so
 * hydration never disagrees and no state is written from an effect body.
 */

type Listener = () => void;

const LANG_KEY = "saeed-sana-lang";
const OPENED_KEY = "saeed-sana-opened";

const langListeners = new Set<Listener>();
let langCache: Lang | null = null;

function readLang(): Lang {
  if (langCache !== null) return langCache;
  let value: Lang = "it";
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === "it" || saved === "ar") value = saved;
  } catch {
    /* storage blocked — keep Italian */
  }
  langCache = value;
  return value;
}

function subscribeLang(listener: Listener) {
  langListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === LANG_KEY) {
      langCache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    langListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setStoredLang(next: Lang) {
  langCache = next;
  try {
    window.localStorage.setItem(LANG_KEY, next);
  } catch {
    /* ignore */
  }
  langListeners.forEach((listener) => listener());
}

export function useStoredLang(): Lang {
  return useSyncExternalStore<Lang>(subscribeLang, readLang, () => "it");
}

const openedListeners = new Set<Listener>();
let openedCache: boolean | null = null;

function readOpened(): boolean {
  if (openedCache !== null) return openedCache;
  try {
    openedCache = window.sessionStorage.getItem(OPENED_KEY) === "1";
  } catch {
    openedCache = false;
  }
  return openedCache;
}

function subscribeOpened(listener: Listener) {
  openedListeners.add(listener);
  return () => {
    openedListeners.delete(listener);
  };
}

export function markOpened() {
  openedCache = true;
  try {
    window.sessionStorage.setItem(OPENED_KEY, "1");
  } catch {
    /* ignore */
  }
  openedListeners.forEach((listener) => listener());
}

/** True once the sealed cover has been opened in this browser session. */
export function useSessionOpened(): boolean {
  return useSyncExternalStore<boolean>(subscribeOpened, readOpened, () => false);
}
