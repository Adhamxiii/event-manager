import { UserButton } from "@neondatabase/auth/react";
import Link from "next/link";
import { Suspense } from "react";

const Header = () => {
  return (
    <header className="border-b border-border bg-[var(--surface)/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-sm font-semibold tracking-wide">
          Event Planner
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm text-foreground">
            Dashboard
          </Link>
          <Suspense fallback={<span className="inline-block h-8 w-8" />}>
            <UserButton size="icon" />
          </Suspense>
        </nav>
      </div>
    </header>
  );
};

export default Header;
