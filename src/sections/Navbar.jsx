import React from "react";
import { useState } from "react";
const Navbar = () => {
    const [open, setOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "#" },
        { name: "Solutions", href: "#" },
        { name: "Residential", href: "#" },
        { name: "Industrial", href: "#" },
        { name: "About", href: "#" },
        { name: "Pricing", href: "#" },
    ];

    return (
        <header className="bg-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav className="h-16 flex items-center">
                    {/* Left: Logo */}
                    <div className="flex-1 flex items-center">
                        <a href="#" className="flex items-center gap-3">
                            <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-linear-to-br from-emerald-400 to-green-600 shadow">
                                {/* energy leaf / bolt icon */}
                                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
                                    <path d="M13 2L3 14h7l-1 8L21 10h-7l-1-8z" fill="currentColor" />
                                </svg>
                            </span>
                            <span className="text-lg font-semibold text-slate-800">Energem</span>
                        </a>
                    </div>

                    {/* Middle: Nav links (centered on md+ / hidden on small) */}
                    <div className="hidden lg:flex flex-1 justify-center">
                        <ul className="flex items-center space-x-6">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-slate-600 hover:text-slate-900 px-2 py-1 rounded-md text-sm font-medium transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right: CTA + Mobile menu button */}
                    <div className="flex-1 flex items-center justify-end gap-3">
                        <div className="hidden sm:flex items-center gap-3">
                            <a
                                href="#"
                                className="px-4 py-2 rounded-md text-sm font-medium text-green-700 bg-green-100 hover:bg-green-200 transition"
                            >
                                Log In
                            </a>
                            <a
                                href="#"
                                className="px-4 py-2 rounded-md text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md transition"
                            >
                                Sign Up
                            </a>
                        </div>

                        {/* Mobile: menu toggle */}
                        <button
                            type="button"
                            onClick={() => setOpen((s) => !s)}
                            aria-controls="mobile-menu"
                            aria-expanded={open}
                            className="sm:hidden inline-flex items-center justify-center p-2 rounded-md text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        >
                            <span className="sr-only">Open main menu</span>
                            {open ? (
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                                    <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                                    <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                        </button>
                    </div>
                </nav>
            </div>

            {/* Mobile menu (collapsible) */}
            <div
                id="mobile-menu"
                className={`sm:hidden transition-max-height duration-300 ease-in-out overflow-hidden bg-white ${open ? "max-h-screen" : "max-h-0"}`}
            >
                <div className="px-4 pt-4 pb-6 space-y-4">
                    <ul className="flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className="block px-3 py-2 rounded-md text-slate-700 hover:bg-slate-50 transition"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                        <a
                            href="#"
                            className="w-full text-center px-4 py-2 rounded-md text-sm font-medium text-green-700 bg-green-100 hover:bg-green-200 transition"
                        >
                            Log In
                        </a>
                        <a
                            href="#"
                            className="w-full text-center px-4 py-2 rounded-md text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition"
                        >
                            Sign Up
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navbar;