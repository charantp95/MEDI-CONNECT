"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  badge?: number;
  onClick?: () => void;
}

export function CircularSidebar({
  items,
  footerItem,
  className,
}: {
  items: NavItem[];
  footerItem?: NavItem;
  className?: string;
}) {
  return (
    <aside
      aria-label="Primary spatial navigation"
      className={cn(
        "hidden lg:flex flex-col items-center justify-between py-4 px-2.5 glass-ornament rounded-full gap-4",
        className
      )}
    >
      <div className="flex flex-col items-center gap-3">
        {items.map((item) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={item.onClick}
            aria-label={item.label}
            title={item.label}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className={cn(
              "focus-ring relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200",
              item.active
                ? "bg-teal-brand text-white shadow-[0_8px_22px_rgba(14,124,134,0.45)]"
                : "glass-panel text-ink-secondary hover:text-teal-brand dark:hover:text-[#3CCAD6] hover:shadow-[0_0_20px_rgba(14,124,134,0.28)]"
            )}
          >
            {item.icon}
            {typeof item.badge === "number" && item.badge > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-coral-brand px-1 text-[10px] font-bold text-white shadow">
                {item.badge}
              </span>
            )}
          </motion.button>
        ))}
      </div>

      {footerItem && (
        <motion.button
          type="button"
          onClick={footerItem.onClick}
          aria-label={footerItem.label}
          title={footerItem.label}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="glass-panel focus-ring flex h-11 w-11 items-center justify-center rounded-full text-ink-secondary hover:text-coral-brand transition-colors"
        >
          {footerItem.icon}
        </motion.button>
      )}
    </aside>
  );
}

export function OrnamentBar({
  items,
  className,
}: {
  items: NavItem[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Floating ornament navigation"
      className={cn(
        "glass-ornament inline-flex items-center gap-1.5 rounded-full px-2.5 py-2",
        className
      )}
    >
      {items.map((item) => (
        <motion.button
          key={item.id}
          type="button"
          onClick={item.onClick}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className={cn(
            "focus-ring relative flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200",
            item.active
              ? "bg-teal-brand text-white shadow-[0_6px_18px_rgba(14,124,134,0.4)]"
              : "text-ink-secondary hover:text-ink-primary hover:bg-white/40 dark:hover:bg-white/10"
          )}
        >
          {item.icon}
          <span className="hidden sm:inline">{item.label}</span>
          {typeof item.badge === "number" && item.badge > 0 && (
            <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-coral-brand px-1 text-[10px] font-bold text-white">
              {item.badge}
            </span>
          )}
        </motion.button>
      ))}
    </nav>
  );
}
