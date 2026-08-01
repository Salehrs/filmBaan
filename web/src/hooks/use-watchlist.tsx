"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface WatchItem {
  key: string;
  mediaType: "movie" | "tv";
  id: number;
  title: string;
  poster: string | null;
  backdrop: string | null;
  year: string | null;
  rating: number | null;
}

interface WatchlistContextValue {
  favorites: WatchItem[];
  watchlist: WatchItem[];
  hydrated: boolean;
  isFavorite: (key: string) => boolean;
  isInWatchlist: (key: string) => boolean;
  toggleFavorite: (item: WatchItem) => void;
  toggleWatchlist: (item: WatchItem) => void;
  removeFromFavorites: (key: string) => void;
  removeFromWatchlist: (key: string) => void;
}

const WatchlistContext = createContext<WatchlistContextValue | null>(null);

const FAV_KEY = "cineverse.favorites";
const WL_KEY = "cineverse.watchlist";

function loadList(key: string): WatchItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as WatchItem[]) : [];
  } catch {
    return [];
  }
}

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<WatchItem[]>([]);
  const [watchlist, setWatchlist] = useState<WatchItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const favs = loadList(FAV_KEY);
    const wl = loadList(WL_KEY);
    if (favs.length > 0) setFavorites(favs);
    if (wl.length > 0) setWatchlist(wl);
    setHydrated(true);
  }, []);

  const persist = useCallback((key: string, items: WatchItem[]) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(items));
    } catch {
      /* ignore quota errors */
    }
  }, []);

  const toggleList = useCallback(
    (
      _list: WatchItem[],
      setList: React.Dispatch<React.SetStateAction<WatchItem[]>>,
      storageKey: string,
      item: WatchItem
    ) => {
      setList((prev) => {
        const exists = prev.some((i) => i.key === item.key);
        const next = exists ? prev.filter((i) => i.key !== item.key) : [item, ...prev];
        persist(storageKey, next);
        return next;
      });
    },
    [persist]
  );

  const toggleFavorite = useCallback(
    (item: WatchItem) => toggleList([], setFavorites, FAV_KEY, item),
    [toggleList]
  );
  const toggleWatchlist = useCallback(
    (item: WatchItem) => toggleList([], setWatchlist, WL_KEY, item),
    [toggleList]
  );

  const removeFromFavorites = useCallback(
    (key: string) => {
      setFavorites((prev) => {
        const next = prev.filter((i) => i.key !== key);
        persist(FAV_KEY, next);
        return next;
      });
    },
    [persist]
  );

  const removeFromWatchlist = useCallback(
    (key: string) => {
      setWatchlist((prev) => {
        const next = prev.filter((i) => i.key !== key);
        persist(WL_KEY, next);
        return next;
      });
    },
    [persist]
  );

  const isFavorite = useCallback(
    (key: string) => favorites.some((i) => i.key === key),
    [favorites]
  );
  const isInWatchlist = useCallback(
    (key: string) => watchlist.some((i) => i.key === key),
    [watchlist]
  );

  const value = useMemo(
    () => ({
      favorites,
      watchlist,
      hydrated,
      isFavorite,
      isInWatchlist,
      toggleFavorite,
      toggleWatchlist,
      removeFromFavorites,
      removeFromWatchlist,
    }),
    [
      favorites,
      watchlist,
      hydrated,
      isFavorite,
      isInWatchlist,
      toggleFavorite,
      toggleWatchlist,
      removeFromFavorites,
      removeFromWatchlist,
    ]
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error("useWatchlist must be used within WatchlistProvider");
  return ctx;
}
