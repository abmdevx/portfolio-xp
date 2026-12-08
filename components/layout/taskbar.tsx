"use client";

import { useState } from "react";

import { Menu, MonitorUp } from "lucide-react";

import { Clock } from "@/components/os/clock";
import { appMeta } from "@/components/os/apps";
import { IconStart } from "@/components/os/xp-icons";
import { NekoToggle } from "@/components/neko/neko-toggle";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { navItems, type SectionId } from "@/data/navigation";
import type { AppId, Win } from "@/lib/os-core";
import { showDesktopAnimated, taskbarClick } from "@/lib/os-dom";
import { os, useFocusId, useWins } from "@/lib/os-store";
import { cn } from "@/lib/utils";

import styles from "./taskbar.module.css";
import { StartMenu } from "./start-menu";
import { ThemeToggle } from "./theme-toggle";

/**
 * Vaul locks body scroll while the drawer is open and restores the saved scroll position 500 ms
 * after it closes. Anything started earlier can be undone by that restore, so we wait it out.
 */
const DRAWER_SETTLE_MS = 650;

/** The drawer's section list, mapped onto apps. Home means "show the desktop". */
const SECTION_APP: Record<SectionId, AppId | null> = {
  home: null,
  about: "about",
  skills: "skills",
  projects: "projects",
  experience: "experience",
  contact: "contact",
};

export function Taskbar() {
  const wins = useWins();
  const focusId = useFocusId();
  const [open, setOpen] = useState(false); // mobile drawer
  const [startOpen, setStartOpen] = useState(false); // desktop Start menu
  const focused = wins.find((w) => w.id === focusId);

  const goTo = (id: SectionId) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      const app = SECTION_APP[id];
      if (app) os.open(app);
      else showDesktopAnimated();
    }, DRAWER_SETTLE_MS);
  };

  return (
    <header className={styles.taskbar}>
      <nav aria-label="Primary" className={styles.nav}>
        {/* desktop: Start button + menu */}
        <Popover open={startOpen} onOpenChange={setStartOpen}>
          <PopoverTrigger asChild>
            <button type="button" className={cn(styles.start, "hidden md:flex")} aria-label="Start menu">
              <IconStart />
              <span>start</span>
            </button>
          </PopoverTrigger>
          <PopoverContent side="top" align="start" className={styles.menuWrap}>
            <StartMenu onDone={() => setStartOpen(false)} />
          </PopoverContent>
        </Popover>

        {/* desktop: one button per open window */}
        <ul className={cn(styles.tasks, "hidden md:flex")} aria-label="Open windows">
          {wins.map((w: Win) => {
            const meta = appMeta(w);
            const on = focusId === w.id && !w.min;
            return (
              <li key={w.id}>
                <button
                  type="button"
                  className={cn(styles.task, on && styles.taskOn)}
                  data-task={w.id}
                  data-neko-spot={w.id}
                  aria-pressed={on}
                  title={meta.title}
                  onClick={() => taskbarClick(w.id)}
                >
                  {meta.icon}
                  <span>{meta.title}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* mobile: show what is open */}
        <span className={cn(styles.where, "md:hidden")}>{focused ? appMeta(focused).title : "Desktop"}</span>

        {/* system tray */}
        <div className={styles.tray}>
          <NekoToggle />
          <Separator orientation="vertical" className="h-4 bg-white/40" />
          <ThemeToggle />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon-sm" className={cn(styles.showDesktop, "hidden md:inline-flex")} aria-label="Show desktop" onClick={showDesktopAnimated}>
                <MonitorUp aria-hidden />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">Show desktop</TooltipContent>
          </Tooltip>
          <Clock className={styles.clock} />
        </div>

        {/* mobile menu: a bottom-opening drawer */}
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <Button variant="ghost" size="icon" className={cn(styles.burger, "rounded-full md:hidden")} aria-label="Open menu">
              <Menu />
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Navigate</DrawerTitle>
              <DrawerDescription className="sr-only">Open a program</DrawerDescription>
            </DrawerHeader>
            <ul className="grid gap-1 px-4 pb-8">
              {navItems.map((item) => {
                const app = SECTION_APP[item.id];
                const isActive = app ? focused?.app === app : !focused;
                return (
                  <li key={item.id}>
                    <Button
                      asChild
                      variant="ghost"
                      size="lg"
                      className={cn("w-full justify-start text-base", isActive && "bg-accent")}
                    >
                      <a href={`#${item.id}`} onClick={goTo(item.id)}>
                        {item.id === "home" ? "Desktop" : item.label}
                      </a>
                    </Button>
                  </li>
                );
              })}
            </ul>
          </DrawerContent>
        </Drawer>
      </nav>
    </header>
  );
}
