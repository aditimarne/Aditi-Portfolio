import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { scrollToTop } from "../lib/scroll";

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const BackToTop = () => {
    const [visible, setVisible] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let raf = 0;
        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const y = window.scrollY;
                const max = document.documentElement.scrollHeight - window.innerHeight;
                setProgress(max > 0 ? y / max : 0);
                setVisible(y > 480);
            });
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.3 }}
                    onClick={scrollToTop}
                    data-testid="back-to-top-button"
                    aria-label="Back to top"
                    className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-teal-500/40 bg-card/80 text-teal-600 backdrop-blur transition-colors duration-300 hover:bg-teal-500 hover:text-slate-950 dark:text-teal-300"
                >
                    <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
                        <circle cx="24" cy="24" r={RADIUS} fill="none" stroke="rgba(20,184,166,0.9)" strokeWidth="2" strokeDasharray={CIRCUMFERENCE} strokeDashoffset={CIRCUMFERENCE * (1 - progress)} strokeLinecap="round" />
                    </svg>
                    <ArrowUp className="relative h-4 w-4" />
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default BackToTop;
