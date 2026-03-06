import type { NoteType } from "../types/note-type";
import type { TabType } from "../types/tab-type";

const NOTES_KEY = "sticky-notes";
const TABS_KEY = "sticky-notes-tabs";
const ACTIVE_TAB_KEY = "sticky-notes-active-tab";

const DEFAULT_TAB_ID = "default-tab";

function ensureTabsAndMigrate(): TabType[] {
  const storedTabs = localStorage.getItem(TABS_KEY);
  if (storedTabs) {
    try {
      return JSON.parse(storedTabs);
    } catch {
      return [];
    }
  }

  const notes = getStoredNotesRaw();
  const hasLegacyNotes = notes.some((n) => !("tabId" in n) || !n.tabId);
  const defaultTab: TabType = {
    id: DEFAULT_TAB_ID,
    name: "Notes",
    order: 0,
  };

  if (hasLegacyNotes) {
    const migratedNotes = notes.map((n) => ({
      ...n,
      tabId: "tabId" in n && n.tabId ? n.tabId : DEFAULT_TAB_ID,
    })) as NoteType[];
    localStorage.setItem(NOTES_KEY, JSON.stringify(migratedNotes));
  }

  const tabs: TabType[] = [defaultTab];
  saveTabs(tabs);
  return tabs;
}

function getStoredNotesRaw(): Record<string, unknown>[] {
  try {
    const stored = localStorage.getItem(NOTES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return [];
  }
}

export const getStoredNotes = (): NoteType[] => {
  ensureTabsAndMigrate();
  const raw = getStoredNotesRaw();
  return raw.filter((n) => "tabId" in n && n.tabId) as unknown as NoteType[];
};

export const saveNotes = (notes: NoteType[]): void => {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
};

export const getStoredTabs = (): TabType[] => {
  return ensureTabsAndMigrate();
};

export const saveTabs = (tabs: TabType[]): void => {
  try {
    localStorage.setItem(TABS_KEY, JSON.stringify(tabs));
  } catch (error) {
    console.error("Error saving tabs to localStorage:", error);
  }
};

export const getActiveTabId = (): string => {
  ensureTabsAndMigrate();
  try {
    const stored = localStorage.getItem(ACTIVE_TAB_KEY);
    if (stored) {
      const tabs = getStoredTabs();
      const exists = tabs.some((t) => t.id === stored);
      if (exists) return stored;
    }
  } catch {
    return DEFAULT_TAB_ID;
  }
  const tabs = getStoredTabs();
  return tabs[0]?.id ?? DEFAULT_TAB_ID;
};

export const saveActiveTabId = (tabId: string): void => {
  try {
    localStorage.setItem(ACTIVE_TAB_KEY, tabId);
  } catch (error) {
    console.error("Error saving active tab to localStorage:", error);
  }
};
