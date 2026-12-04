"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, X } from "lucide-react";

export interface ToastMessage {
  id: string;
  title: string;
  body: string;
}

export function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 top-20 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2.5"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 24, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.96 }}
            className="glass-panel-strong pointer-events-auto flex items-start gap-3 rounded-[22px] p-3.5 shadow-xl"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-brand text-white">
              <Bell className="h-4 w-4" />
            </span>
            <div className="flex-1 text-xs">
              <p className="font-bold text-ink-primary">{t.title}</p>
              <p className="mt-0.5 text-ink-secondary">{t.body}</p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              aria-label="Dismiss notification"
              className="text-ink-secondary hover:text-ink-primary"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
