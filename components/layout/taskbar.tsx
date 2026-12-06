"use client";

import { useState } from "react";

import { Menu } from "lucide-react";

import { Clock } from "@/components/os/clock";
import { GithubIcon, LinkedinIcon } from "@/components/os/brand-icons";
import { SceneLink } from "@/components/os/scene-link";
import { IconStart, NavIcon } from "@/components/os/xp-icons";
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
import { navItems } from "@/data/navigation";
import { profile } from "@/data/profile";
import { scrollToScene } from "@/lib/scroll-nav";
import { useActiveScene } from "@/lib/scene-store";
import { cn } from "@/lib/utils";

import styles from "./taskbar.module.css";
import { ThemeToggle } from "./theme-toggle";

/**
 * Vaul locks body scroll while the drawer is open and restores the saved scroll position 500 ms
 * after it closes. A scroll started any earlier is undone by that restore, so we wait it out.
 */
const DRAWER_SETTLE_MS = 650;

export function Taskbar() {
  const active = useActiveScene();
  const [open, setOpen] = useState(false); // mobile drawer
  const [startOpen, setStartOpen] = useState(false); // desktop Start menu
  const current = navItems.find((item) => item.id === active);

  // Vaul locks body scroll while open, which swallows a scroll. So close first, then scroll once
  // the drawer has let go. (scrollToScene also covers the pinned desktop, where #hash jumps cannot work.)
  const goTo = (id: (typeof navItems)[number]["id"]) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToScene(id), DRAWER_SETTLE_MS);
  };

  return (
    <header className={styles.taskbar}>
      <nav aria-label="Primary" className={styles.nav}>
        {/* desktop: the Start button and its menu */}
        <Popover open={startOpen} onOpenChange={setStartOpen}>
          <PopoverTrigger asChild>
            <button type="button" className={cn(styles.start, "hidden md:flex")} aria-label="Start menu">
              <IconStart />
              <span>start</span>
            </button>
          </PopoverTrigger>
          <PopoverContent side="top" align="start" className={styles.menuWrap}>
            <div className={styles.menu}>
              <div className={styles.menuHead}>
                <span className={styles.menuAvatar} aria-hidden="true">
                  ab
                </span>
                <b>{profile.name}</b>
              </div>
              <div className={styles.menuBody}>
                <ul className={styles.menuLeft}>
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <SceneLink to={item.id} onClick={() => setStartOpen(false)}>
                        <NavIcon name={item.icon} />
                        <span>{item.label}</span>
                      </SceneLink>
                    </li>
                  ))}
                </ul>
                <ul className={styles.menuRight}>
                  <li>
                    <a href={profile.socials.github} target="_blank" rel="noreferrer noopener">
                      <GithubIcon /> GitHub<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                  <li>
                    <a href={profile.socials.linkedin} target="_blank" rel="noreferrer noopener">
                      <LinkedinIcon /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                  <li>
                    <a href={profile.socials.email}>
                      <span className={styles.at} aria-hidden="true">
                        @
                      </span>{" "}
                      Email
                    </a>
                  </li>
                </ul>
              </div>
              <div className={styles.menuFoot}>
                <SceneLink to="home" onClick={() => setStartOpen(false)}>
                  Log Off
                </SceneLink>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* desktop: one taskbar button per window */}
        <ul className={cn(styles.tasks, "hidden md:flex")}>
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <SceneLink
                  to={item.id}
                  className={cn(styles.task, isActive && styles.taskOn)}
                  aria-current={isActive ? "true" : undefined}
                  data-neko-spot={item.id}
                >
                  <NavIcon name={item.icon} />
                  <span>{item.label}</span>
                </SceneLink>
              </li>
            );
          })}
        </ul>

        {/* mobile: show where you are */}
        <span className={cn(styles.where, "md:hidden")}>{current?.label}</span>

        {/* system tray */}
        <div className={styles.tray}>
          <NekoToggle />
          <Separator orientation="vertical" className="h-4 bg-white/40" />
          <ThemeToggle />
          <Clock className={styles.clock} />
        </div>

        {/* mobile menu: a bottom-opening drawer */}
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={cn(styles.burger, "rounded-full md:hidden")}
              aria-label="Open menu"
            >
              <Menu />
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Navigate</DrawerTitle>
              <DrawerDescription className="sr-only">Jump to a section of the page</DrawerDescription>
            </DrawerHeader>
            <ul className="grid gap-1 px-4 pb-8">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Button
                    asChild
                    variant="ghost"
                    size="lg"
                    className={cn("w-full justify-start text-base", active === item.id && "bg-accent")}
                  >
                    <a href={`#${item.id}`} onClick={goTo(item.id)}>
                      {item.label}
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          </DrawerContent>
        </Drawer>
      </nav>
    </header>
  );
}
