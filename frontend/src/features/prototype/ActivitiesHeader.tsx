import Link from "next/link";
import type { ReactNode } from "react";

export function ActivitiesHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="j-quest-hero">
      <div>
        <p className="j-eyebrow">GO MAKE A MEMORY</p>
        <h1>Your activities</h1>
        <p>Small actions. Bigger adventures. Choose one, then go offline.</p>
        <Link href="/activities/create" className="j-button">Create an activity</Link>
      </div>
      {children}
    </header>
  );
}
