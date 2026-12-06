import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="grid justify-items-center gap-5">
        <p className="t-label text-muted-foreground">Error 404</p>
        <h1 className="t-display text-[clamp(4rem,18vw,10rem)]">Misprint</h1>
        <p className="t-lead max-w-md text-muted-foreground">
          This page slipped off the press. The cat has been informed.
        </p>
        <Button asChild size="lg">
          <Link href="/">Back to the portfolio</Link>
        </Button>
      </div>
    </main>
  );
}
