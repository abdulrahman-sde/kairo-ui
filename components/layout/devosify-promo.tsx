"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, X } from "reicon-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "kairo:devosify-promo-dismissed";
const PROMO_URL =
  "https://ui.devosify.com/?utm_source=kairo-ui&utm_medium=promo-card";
const SHOW_DELAY = 1200;

function wasDismissed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    return;
  }
}

export function DevosifyPromo() {
  const [open, setOpen] = React.useState(false);
  const reduceMotion = useReducedMotion();
  const hidden = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 16, scale: 0.98 };

  React.useEffect(() => {
    if (wasDismissed()) return;
    const timer = setTimeout(() => setOpen(true), SHOW_DELAY);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    rememberDismissal();
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          aria-label="Devosify UI"
          initial={hidden}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={hidden}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="bg-card text-card-foreground ring-foreground/10 fixed right-3 bottom-3 z-30 w-[calc(100%-1.5rem)] overflow-hidden rounded-2xl shadow-[0_16px_40px_-12px_rgb(0_0_0/0.28)] ring-1 sm:right-5 sm:bottom-5 sm:w-72"
        >
          <a
            href={PROMO_URL}
            target="_blank"
            rel="noopener"
            className="focus-visible:ring-ring block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-inset"
          >
            <span className="relative hidden h-36 overflow-hidden sm:block">
              <Image
                src="/promo/sky.webp"
                alt=""
                fill
                sizes="288px"
                className="object-cover object-[60%_0]"
              />
              <Image
                src="/promo/devosify-library.webp"
                alt=""
                width={1040}
                height={650}
                sizes="252px"
                className="absolute top-5.5 left-4.5 h-auto w-63 rounded-lg shadow-[0_12px_26px_-8px_rgb(12_48_96/0.5)] ring-1 ring-white/65"
              />
              <span className="from-card absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-10% to-transparent" />
            </span>
            <span className="flex items-center gap-3 py-2.5 pr-13 pl-2.5 sm:pt-2.5 sm:pr-3.5 sm:pb-3.5 sm:pl-4">
              <span className="bg-primary/10 flex size-11 shrink-0 items-center justify-center rounded-[10px] sm:hidden">
                <Image
                  src="/promo/devosify-symbol.svg"
                  alt=""
                  width={26}
                  height={26}
                  unoptimized
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">
                  Meet Devosify UI
                </span>
                <span className="text-foreground/60 block text-xs">
                  Components, blocks and dashboards
                </span>
              </span>
              <span className="bg-foreground/6 hidden size-8 shrink-0 items-center justify-center rounded-full sm:flex">
                <ArrowUpRight size={14} aria-hidden />
              </span>
            </span>
          </a>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={dismiss}
            aria-label="Close Devosify UI promo"
            className="absolute top-1/2 right-1 size-11 -translate-y-1/2 rounded-full sm:top-2.5 sm:right-2.5 sm:size-7 sm:translate-y-0 sm:bg-slate-900/45 sm:text-white sm:hover:bg-slate-900/60 sm:hover:text-white"
          >
            <X size={14} aria-hidden />
          </Button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
