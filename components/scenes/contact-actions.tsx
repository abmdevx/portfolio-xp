"use client";

import * as React from "react";
import { Check, Copy, Mail } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

/** "Email me" opens the mail client; "Copy address" is for people without one (or on a shared machine). */
export function ContactActions() {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email address copied", { description: profile.email });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Couldn't copy automatically", { description: `Please copy it by hand: ${profile.email}` });
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button asChild size="lg" variant="primary">
        <a href={profile.socials.email}>
          <Mail /> Email me
        </a>
      </Button>
      <Button size="lg" variant="outline" onClick={copy}>
        {copied ? <Check /> : <Copy />}
        {copied ? "Copied" : "Copy address"}
      </Button>
    </div>
  );
}
