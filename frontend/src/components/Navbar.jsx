import { useEffect, useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { navLinks } from "../data/content";
import { scrollToId } from "../lib/scroll";
import { ThemeContext } from "../lib/theme";
import Monogram from "./Monogram";

const useActiveSection = () => {
    const [active, setActive] = useState("home");
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );
        navLinks.forEach((l) => {
            const el = document.getElementById(l.id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);
    return active;
};

export const Navbar = () => {
    const active = useActiveSection();
    const { theme, setTheme } = useContext(ThemeContext);
    const [open, setOpen] = useState(false);

    const go = (id) => {
        setOpen(false);
        scrollToId(id);
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50 glass-panel" data-testid="navbar">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
                <button
                    onClick={() => go("home")}
                    data-testid="navbar-brand-logo"
                    className="flex items-center gap-3"
                    aria-label="Back to top"
                >
                    <Monogram size={36} className="rounded-lg" />
                    <span className="font-display text-base font-semibold tracking-tight">
                        Aditi Marne
                    </span>
                </button>

                <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
                    {navLinks.map((l) => (
                        <button
                            key={l.id}
                            onClick={() => go(l.id)}
                            data-testid={`nav-link-${l.id}`}
                            className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                                active === l.id
                                    ? "font-semibold text-teal-600 dark:text-teal-400"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            {active === l.id && (
                                <motion.span
                                    layoutId="nav-pill"
                                    className="absolute inset-0 -z-10 rounded-full border border-teal-500/25 bg-teal-500/10"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                                />
                            )}
                            {l.label}
                        </button>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        data-testid="theme-toggle-button"
                        aria-label="Toggle light and dark theme"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-[color,border-color] duration-300 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300"
                    >
                        <motion.span
                            key={theme}
                            initial={{ rotate: -60, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            transition={{ duration: 0.35 }}
                            className="flex"
                        >
                            {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
                        </motion.span>
                    </button>
                    <button
                        onClick={() => setOpen(!open)}
                        data-testid="mobile-menu-toggle"
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground lg:hidden"
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-border lg:hidden"
                        aria-label="Mobile"
                    >
                        <div className="flex flex-col px-6 pb-6 pt-2">
                            {navLinks.map((l) => (
                                <button
                                    key={l.id}
                                    onClick={() => go(l.id)}
                                    data-testid={`nav-mobile-link-${l.id}`}
                                    className={`border-b border-border/60 py-3.5 text-left text-sm ${
                                        active === l.id
                                            ? "font-semibold text-teal-600 dark:text-teal-400"
                                            : "text-muted-foreground"
                                    }`}
                                >
                                    {l.label}
                                </button>
                            ))}
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
