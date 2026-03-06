import { useCallback, useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  getStoredTabs,
  saveTabs,
  getActiveTabId,
  saveActiveTabId,
} from "../utils/local-storage-handlers";
import type { TabType } from "../types/tab-type";

export const useTabs = () => {
  const queryClient = useQueryClient();
  const [tabs, setTabs] = useState<TabType[]>(() => getStoredTabs());
  const [activeTabId, setActiveTabIdState] = useState<string>(() =>
    getActiveTabId()
  );

  const invalidateTabs = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["tabs"] });
  }, [queryClient]);

  const addTab = useCallback(
    (name: string = `Tab ${getStoredTabs().length + 1}`) => {
      const currentTabs = getStoredTabs();
      const maxOrder = Math.max(...currentTabs.map((t) => t.order), -1);
      const newTab: TabType = {
        id: crypto.randomUUID(),
        name: name.trim() || `Tab ${currentTabs.length + 1}`,
        order: maxOrder + 1,
      };
      const updated = [...currentTabs, newTab].sort((a, b) => a.order - b.order);
      saveTabs(updated);
      setTabs(updated);
      setActiveTabIdState(newTab.id);
      saveActiveTabId(newTab.id);
      invalidateTabs();
    },
    [invalidateTabs]
  );

  const removeTab = useCallback(
    (tabId: string) => {
      const currentTabs = getStoredTabs();
      if (currentTabs.length <= 1) return;
      const filtered = currentTabs.filter((t) => t.id !== tabId);
      saveTabs(filtered);
      setTabs(filtered);
      const wasActive = activeTabId === tabId;
      if (wasActive) {
        const newActive = filtered[0]?.id ?? "";
        setActiveTabIdState(newActive);
        saveActiveTabId(newActive);
      }
      invalidateTabs();
    },
    [activeTabId, invalidateTabs]
  );

  const setActiveTab = useCallback((tabId: string) => {
    setActiveTabIdState(tabId);
    saveActiveTabId(tabId);
  }, []);

  const reorderTabs = useCallback(
    (fromIndex: number, toIndex: number) => {
      const currentTabs = [...getStoredTabs()].sort((a, b) => a.order - b.order);
      const [removed] = currentTabs.splice(fromIndex, 1);
      currentTabs.splice(toIndex, 0, removed);
      const reordered = currentTabs.map((t, i) => ({ ...t, order: i }));
      saveTabs(reordered);
      setTabs(reordered);
      invalidateTabs();
    },
    [invalidateTabs]
  );

  const renameTab = useCallback(
    (tabId: string, name: string) => {
      const currentTabs = getStoredTabs();
      const updated = currentTabs.map((t) =>
        t.id === tabId ? { ...t, name } : t
      );
      saveTabs(updated);
      setTabs(updated);
      invalidateTabs();
    },
    [invalidateTabs]
  );

  useEffect(() => {
    setTabs(getStoredTabs());
    setActiveTabIdState(getActiveTabId());
  }, []);

  return {
    tabs: tabs.sort((a, b) => a.order - b.order),
    activeTabId,
    addTab,
    removeTab,
    setActiveTab,
    reorderTabs,
    renameTab,
  };
};
