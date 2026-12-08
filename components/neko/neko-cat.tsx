"use client";

import * as React from "react";

import { useNeko } from "./neko-provider";

const SCRIPT_ID = "oneko-script";

/**
 * NekoCat: the wandering pixel cat (oneko.js + sprite, served from /public/oneko so there is no
 * third-party request). Loads the script once, then shows or hides the cat as the visitor chooses.
 * Renders nothing itself.
 */
export function NekoCat() {
  const { awake, available, onDesktop } = useNeko();
  const visible = awake && onDesktop;

  // load once
  React.useEffect(() => {
    if (!available || document.getElementById(SCRIPT_ID)) return;
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = "/oneko/oneko.js";
    script.dataset.cat = "/oneko/oneko.gif";
    script.async = true;
    document.body.appendChild(script);
  }, [available]);

  // show / hide (the script keeps running, harmlessly)
  React.useEffect(() => {
    if (!available) return;
    const apply = () => {
      const cat = document.getElementById("oneko");
      const hint = document.getElementById("oneko-hint");
      if (cat) cat.style.display = visible ? "block" : "none";
      if (!visible && hint) hint.style.display = "none";
      return Boolean(cat);
    };
    if (apply()) return;
    // the element appears once the script has run
    const id = window.setInterval(() => {
      if (apply()) window.clearInterval(id);
    }, 200);
    return () => window.clearInterval(id);
  }, [visible, available]);

  return null;
}
