import React, { Component, useEffect, useState } from "react";
import Lenis from "lenis";
import { ThemeContext } from "./lib/theme";
import { setLenis, scrollToId } from "./lib/scroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EditorialMarquee from "./components/EditorialMarquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    componentDidCatch(error) {
        console.error(error);
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="flex min-h-screen items-center justify-center p-8 text-center text-muted-foreground">
                    Something went wrong. Please refresh the page.
                </div>
            );
        }
        return this.props.children;
    }
}

const App = () => {
    const [theme, setTheme] = useState(() => {
        try {
            const t = localStorage.getItem("theme");
            return t === "light" ? "light" : "dark";
        } catch (e) {
            return "dark";
        }
    });

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        try {
            localStorage.setItem("theme", theme);
        } catch (e) {}
    }, [theme]);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
        setLenis(lenis);
        let raf = 0;
        const loop = (time) => {
            lenis.raf(time);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
            setLenis(null);
        };
    }, []);

    useEffect(() => {
        const hash = window.location.hash?.slice(1);
        if (hash) {
            const t = setTimeout(() => scrollToId(hash), 200);
            return () => clearTimeout(t);
        }
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            <ErrorBoundary>
                <div className="grain relative min-h-screen bg-background text-foreground">
                    <a
                        href="#home"
                        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-teal-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
                    >
                        Skip to content
                    </a>
                    <Navbar />
                    <main>
                        <Hero />
                        <EditorialMarquee />
                        <About />
                        <Skills />
                        <Projects />
                        <Experience />
                        <Education />
                        <Contact />
                    </main>
                    <Footer />
                    <BackToTop />
                </div>
            </ErrorBoundary>
        </ThemeContext.Provider>
    );
};

export default App;
