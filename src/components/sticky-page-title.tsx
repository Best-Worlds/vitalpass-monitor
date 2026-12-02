"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

const StickyTrailingContext = createContext<
  ((trailing: ReactNode) => void) | null
>(null);

export function useStickyPageTrailing(trailing: ReactNode) {
  const setTrailing = useContext(StickyTrailingContext);

  useEffect(() => {
    if (!setTrailing) {
      return;
    }

    setTrailing(trailing);

    return () => {
      setTrailing(null);
    };
  }, [setTrailing, trailing]);
}

export function StickyPageShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const [trailing, setTrailing] = useState<ReactNode>(null);
  const [headerGone, setHeaderGone] = useState(false);
  const [tabsGone, setTabsGone] = useState(false);
  const trailingSetter = useMemo(() => setTrailing, []);

  useEffect(() => {
    const header = document.querySelector("[data-section-header]");
    const tabs = document.querySelector("[data-crux-scope-tabs]");
    const observers: IntersectionObserver[] = [];

    if (header instanceof HTMLElement) {
      const headerObserver = new IntersectionObserver(
        ([entry]) => {
          setHeaderGone(!entry.isIntersecting);
        },
        { threshold: 0 },
      );
      headerObserver.observe(header);
      observers.push(headerObserver);
    }

    if (tabs instanceof HTMLElement) {
      const tabsObserver = new IntersectionObserver(
        ([entry]) => {
          setTabsGone(!entry.isIntersecting);
        },
        { threshold: 0 },
      );
      tabsObserver.observe(tabs);
      observers.push(tabsObserver);
    }

    return () => {
      for (const observer of observers) {
        observer.disconnect();
      }
    };
  }, [trailing]);

  const visible = headerGone;
  const showTrailing = trailing !== null && tabsGone;

  return (
    <StickyTrailingContext.Provider value={trailingSetter}>
      {children}
      <div
        className={cn(
          "fixed top-14 right-0 left-(--app-sidebar-width) z-50 border-b border-border bg-background/95 backdrop-blur-sm transition-[transform,opacity] duration-200 md:top-0",
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0",
        )}
        aria-hidden={!visible}
      >
        <div className="mx-auto flex h-12 w-full max-w-6xl items-center justify-between gap-3 px-6">
          <p className="min-w-0 truncate text-sm font-semibold tracking-tight">
            {title}
          </p>
          {showTrailing ? <div className="shrink-0">{trailing}</div> : null}
        </div>
      </div>
    </StickyTrailingContext.Provider>
  );
}
