"use client";

import { useState, useRef, useEffect } from "react";

const ErrorText = () => {
  const [open, setOpen] = useState(true);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 backdrop-blur-md bg-black/30 transition-opacity" />
      )}

      <div
        onClick={() => setOpen(false)}
        ref={sidebarRef}
        className={`fixed z-50 max-w-3xl w-full p-6 card transition-all duration-0
          ${open ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-100 visible" : "opacity-0 invisible"}
        `}
      >
        <section className="space-y-4 border-l-4 border-red-500 pl-6">
          <p className="text-lg font-semibold text-red-300">
            The Pi I was running the backend on decided to retire early 🥲  
            A new one is on the way, so things will be back up soon!  
            You can still explore the framework in the meantime. Click anywhere to continue :)
          </p>
        </section>
      </div>

      {open && (
        <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 text-center text-white z-50">
          <p className="text-lg">Reach out to me at:</p>
          <a
            href="mailto:siddharth22sharma@gmail.com"
            className="text-white hover:underline text-lg"
          >
            siddharth22sharma@gmail.com
          </a>
        </div>
      )}
    </>
  );
};

export default ErrorText;
