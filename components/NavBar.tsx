"use client";

import { Github, Menu , Globe} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60 border-b border-neutral-900">
      <nav className="container-x flex h-14 items-center justify-between">
      <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="h-3 w-3 rounded-full bg-blue-500 inline-block" />
          Monocular 3D Tracking
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-2">
          <a className="btn-ghost" href="#overview">Overview</a>
          <a className="btn-ghost" href="#algorithm">Algorithm</a>
          <a className="btn-ghost" href="#demo">Demo</a>
          <a className="btn-primary" href="https://siddharthsharma.dev" target="_blank" rel="noreferrer">
            <Globe className="h-4 w-4" /> .Dev
          </a>
          <a className="btn-primary" href="https://github.com/SuperSid99" target="_blank" rel="noreferrer">
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden btn-ghost"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </nav>

      {/* Mobile sheet */}
      {open && (
        <div className="md:hidden border-t border-neutral-900">
          <div className="container-x py-3 grid gap-2">
            <a className="btn-ghost" href="#overview" onClick={() => setOpen(false)}>Overview</a>
            <a className="btn-ghost" href="#algorithm" onClick={() => setOpen(false)}>Algorithm</a>
            <a className="btn-ghost" href="#demo" onClick={() => setOpen(false)}>Demo</a>
            <a className="btn-primary justify-center" href="https://siddharth.sharma.dev" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              <Globe className="h-4 w-4" /> .Dev
            </a>
            <a className="btn-primary justify-center" href="https://github.com/SuperSid99" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
