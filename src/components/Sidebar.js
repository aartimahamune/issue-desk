import Link from "next/link";
import { useState } from "react";

export default function Sidebar({ title }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* PAGE HEADER */}
      <header className="fixed top-0 left-0 right-0 bg-slate-800 text-white z-40">
        <div className="h-18 md:h-20 flex items-center px-4 md:pl-[17rem]">
          
          {/* Mobile menu button */}
          <button
            className="md:hidden mr-3 text-xl font-bold"
            onClick={() => setOpen(true)}
            aria-label="Toggle menu"
          >
            ☰
          </button>

          <h1 className="text-lg sm:text-xl font-semibold truncate">
            {title}
          </h1>
        </div>
      </header>

      {/* OVERLAY (mobile only) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed top-0 left-0 h-screen w-64
          bg-slate-900 text-white
          transform transition-transform duration-300 z-50
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* LOGO */}
        <div className="h-18 md:h-20 flex items-center px-6">
          <span className="text-2xl font-bold tracking-wide">
            <span className="text-indigo-600">Issue</span>
            <span className="text-white">Desk</span>
          </span>
        </div>

        {/* Divider */}
        <hr className="border-slate-700 mx-4 mt-0 mb-4" />

        {/* MENU */}
        <nav className="px-4 space-y-1">
          <Link
            href="/"
            className="block px-4 py-2 rounded-md hover:bg-slate-700 transition"
            onClick={() => setOpen(false)}
          >
            Dashboard
          </Link>

          <Link
            href="/issues"
            className="block px-4 py-2 rounded-md hover:bg-slate-700 transition"
            onClick={() => setOpen(false)}
          >
            View Issues
          </Link>

          <Link
            href="/create"
            className="block px-4 py-2 rounded-md hover:bg-slate-700 transition"
            onClick={() => setOpen(false)}
          >
            Create Issue
          </Link>
        </nav>
      </aside>
    </>
  );
}
