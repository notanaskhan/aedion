"use client";

import React, {
  ComponentPropsWithoutRef,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  type Transition,
} from "framer-motion";

/** Strongly typed transition to avoid type-widening issues */
const SPRING: Transition = { type: "spring", stiffness: 350, damping: 40 };

export function AnimatedListItem({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      layout
      className="mx-auto w-full"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1, originY: 0 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={SPRING}
    >
      {children}
    </motion.div>
  );
}

export interface AnimatedListProps extends ComponentPropsWithoutRef<"div"> {
  /** Delay between adding each next item (ms) */
  delay?: number;
  children: React.ReactNode;
}

/**
 * AnimatedList progressively reveals its children (top-first), with subtle motion.
 * - Keeps layout animations smooth via `layout`.
 * - Uses a typed Transition to satisfy framer-motion’s HTMLMotionProps.
 */
export const AnimatedList = React.memo(
  ({ children, className, delay = 1000, ...props }: AnimatedListProps) => {
    const [index, setIndex] = useState(0);
    const childrenArray = useMemo(
      () => React.Children.toArray(children),
      [children]
    );

    // Incrementally reveal items until all are shown
    useEffect(() => {
      if (index < childrenArray.length - 1) {
        const timeout = setTimeout(() => {
          setIndex((prev) => (prev + 1) % childrenArray.length);
        }, delay);
        return () => clearTimeout(timeout);
      }
    }, [index, delay, childrenArray.length]);

    const itemsToShow = useMemo(() => {
      return childrenArray.slice(0, index + 1).reverse();
    }, [index, childrenArray]);

    return (
      <div
        className={cn("flex flex-col items-center gap-4", className)}
        {...props}
      >
        <AnimatePresence>
          {itemsToShow.map((item, idx) => {
            // Ensure a stable key even if the child lacks one
            const key =
              (item as React.ReactElement)?.key ?? `animated-item-${idx}`;
            return <AnimatedListItem key={key}>{item}</AnimatedListItem>;
          })}
        </AnimatePresence>
      </div>
    );
  }
);

AnimatedList.displayName = "AnimatedList";
