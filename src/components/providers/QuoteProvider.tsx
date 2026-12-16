'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { CropMode } from '@/components/ui/PreviewImage';

export const MAX_QUOTE_ITEMS = 5;
const STORAGE_KEY = 'quadros-quote-list';

export interface QuoteItem {
  key: string; // `${slug}__${finishId}`
  slug: string;
  sku: string;
  name: string;
  finishId: string;
  finishName: string;
  imageSrc: string;
  cropMode: CropMode;
  dimensionsLabel: string;
  quantity: number;
}

interface QuoteContextValue {
  items: QuoteItem[];
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<QuoteItem, 'key' | 'quantity'>) => { ok: boolean; reason?: 'limit' };
  removeItem: (key: string) => void;
  updateQty: (key: string, delta: number) => void;
  clearQuote: () => void;
  hasItem: (slug: string, finishId: string) => boolean;
  buildQuoteText: () => string;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(parsed.slice(0, MAX_QUOTE_ITEMS));
        }
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const openDrawer = useCallback(() => setIsOpen(true), []);
  const closeDrawer = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (incoming: Omit<QuoteItem, 'key' | 'quantity'>): { ok: boolean; reason?: 'limit' } => {
      const key = `${incoming.slug}__${incoming.finishId}`;
      const existing = items.find((i) => i.key === key);
      if (existing) {
        setItems((prev) =>
          prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i))
        );
        return { ok: true };
      }
      if (items.length >= MAX_QUOTE_ITEMS) {
        return { ok: false, reason: 'limit' };
      }
      setItems((prev) => [...prev, { ...incoming, key, quantity: 1 }]);
      return { ok: true };
    },
    [items]
  );

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const updateQty = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const clearQuote = useCallback(() => {
    setItems([]);
  }, []);

  const hasItem = useCallback(
    (slug: string, finishId: string) => {
      const key = `${slug}__${finishId}`;
      return items.some((i) => i.key === key);
    },
    [items]
  );

  const buildQuoteText = useCallback(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const lines = items.map((item, idx) => {
      const url = `${origin}/products/${item.slug}?finish=${encodeURIComponent(item.finishId)}`;
      return `${idx + 1}. ${item.name} (${item.sku}) × ${item.quantity}\n   Finish: ${item.finishName} | Size: ${item.dimensionsLabel || 'Made to your measurements'}\n   Link: ${url}`;
    });
    return `Hi QUADROS! I'd like to request a free consult & quote for these pieces:\n\n${lines.join('\n\n')}`;
  }, [items]);

  return (
    <QuoteContext.Provider
      value={{
        items,
        isOpen,
        openDrawer,
        closeDrawer,
        addItem,
        removeItem,
        updateQty,
        clearQuote,
        hasItem,
        buildQuoteText,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error('useQuote must be used inside QuoteProvider');
  return ctx;
}
