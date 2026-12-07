"use client";

import { useEffect, useRef, useState } from "react";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const cvs = [
    { href: "/cv-tan-dat-truong-en.pdf", label: "English", lang: "en" },
    { href: "/cv-tan-dat-truong-fr.pdf", label: "Français", lang: "fr" },
];

export default function CvMenu() {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const close = (e: MouseEvent | KeyboardEvent) => {
            if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", close);
        document.addEventListener("keydown", close);
        return () => {
            document.removeEventListener("mousedown", close);
            document.removeEventListener("keydown", close);
        };
    }, [open]);

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setOpen((o) => !o)}
                aria-haspopup="menu"
                aria-expanded={open}
                className="flex items-center text-sm font-bold hover:text-blue-400"
            >
                CV <ExpandMoreIcon fontSize="small" className={`transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
                <ul role="menu" className="absolute right-0 mt-2 w-32 rounded-md border border-gray-700 bg-gray-950 py-1 shadow-lg">
                    {cvs.map((cv) => (
                        <li key={cv.lang} role="none">
                            <a
                                role="menuitem"
                                href={cv.href}
                                hrefLang={cv.lang}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setOpen(false)}
                                className="block px-4 py-2 text-sm hover:text-blue-400"
                            >
                                {cv.label}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
