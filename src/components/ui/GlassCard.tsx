"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "strong" | "subtle" | "mint" | "peach";
  radius?: "sm" | "md" | "lg";
  tilt?: boolean;
  specular?: boolean;
}

const variantClasses = {
  default: "glass-panel",
  strong: "glass-panel-strong",
  subtle: "glass-panel bg-white/45 dark:bg-white/[0.06]",
  mint: "glass-panel bg-[#CFEFE3]/60 dark:bg-[#0E7C86]/25 border-[#0E7C86]/25",
  peach: "glass-panel bg-[#FF7A59]/12 dark:bg-[#FF7A59]/14 border-[#FF7A59]/25",
};

const radiusClasses = {
  sm: "rounded-[24px]",
  md: "rounded-[28px]",
  lg: "rounded-[36px]",
};

export function GlassCard({
  children,
  className,
  variant = "default",
  radius = "md",
  tilt = false,
  specular = true,
  ...props
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt || prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !prefersReduced
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={cn(
        variantClasses[variant],
        radiusClasses[radius],
        specular && "specular-edge",
        "transition-shadow duration-300",
        className
      )}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </motion.div>
  );
}
