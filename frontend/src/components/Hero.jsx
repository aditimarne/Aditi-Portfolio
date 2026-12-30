import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { useContext, useRef } from "react";
import { profile, typingPhrases } from "../data/content";
import { scrollToId } from "../lib/scroll";
import { ThemeContext } from "../lib/theme";
import Monogram from "./Monogram";
import ParticleField from "./ParticleField";
import { MaskedLine } from "./Reveal";
import TypingLine from "./TypingLine";

const socials = [
    { icon: Github, href: profile.github, label: "Aditi Ajay Marne on GitHub", testid: "hero-github-link" },
    { icon: Linkedin, href: profile.linkedin, label: "Aditi Ajay Marne on LinkedIn", testid: "hero-linkedin-link" },
    { icon: Mail, href: `mailto:${profile.email}`, label: "Email Aditi Ajay Marne", testid: "hero-email-link" },
];

export const Hero = () => {
    const ref = useRef(null);
    const { theme } = useContext(ThemeContext);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const crestY = useTransform(scrollYProgress, [0, 1], [0, 90]);

    return (
        <section
            id="home"
            ref={ref}
            data-testid="hero-section"
            className="relative flex min-h-screen items-center overflow-hidden"
        >
            <div className="absolute inset-0 bg-grid" aria-hidden="true" />
            <div
                className="absolute -top-24 right-[8%] h-96 w-96 rounded-full bg-pink-500/10 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="absolute bottom-[-10%] left-[-8%] h-[26rem] w-[26rem] rounded-full bg-pink-400/10 blur-3xl"
                aria-hidden="true"
            />
            <ParticleField theme={theme} />

            <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 pb-28 pt-32 md:pt-36 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.05 }}
                        data-testid="hero-availability-badge"
                        className="inline-flex w-fit items-center gap-2.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-1.5 text-xs font-medium text-pink-700 dark:text-pink-300"
                    >
                        <span className="relative flex h-2 w-2" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-400" />
                        </span>
                        {profile.badge}
                    </motion.div>

                    <h1 className="mt-7 font-display text-[clamp(2.6rem,7.5vw,5.6rem)] font-extrabold leading-[0.98] tracking-tight">
                        <MaskedLine delay={0.15}>Aditi Ajay</MaskedLine>
                        <MaskedLine delay={0.28}>
                            <span className="text-gradient-pink">Marne</span>
                        </MaskedLine>
                    </h1>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.55 }}
                    >
                        <TypingLine phrases={typingPhrases} className="mt-7 min-h-[1.75rem] text-sm sm:text-base" />
                        <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                            {profile.title} | {profile.location}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.7 }}
                        className="mt-10 flex flex-wrap items-center gap-4"
                    >
                        <button
                            onClick={() => scrollToId("projects")}
                            data-testid="hero-view-projects-button"
                            className="group inline-flex items-center gap-2 rounded-full bg-pink-500 px-7 py-3 text-sm font-semibold text-slate-950 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-glow"
                        >
                            View Projects
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                        <a
                            href={profile.cvUrl}
                            download="Aditi_Marne_CV.pdf"
                            data-testid="hero-download-cv-button"
                            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3 text-sm font-semibold backdrop-blur transition-[border-color,color] duration-300 hover:border-pink-500/50 hover:text-pink-600 dark:hover:text-pink-300"
                        >
                            Download CV
                            <Download className="h-4 w-4" />
                        </a>
                        <button
                            onClick={() => scrollToId("contact")}
                            data-testid="hero-contact-me-button"
                            className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-semibold text-muted-foreground underline-offset-8 transition-colors duration-300 hover:text-foreground hover:underline"
                        >
                            Contact Me
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.9 }}
                        className="mt-11 flex items-center gap-3"
                    >
                        {socials.map(({ icon: Icon, href, label, testid }) => (
                            <a
                                key={testid}
                                href={href}
                                target={href.startsWith("mailto") ? undefined : "_blank"}
                                rel="noopener noreferrer"
                                aria-label={label}
                                data-testid={testid}
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-pink-500/50 hover:text-pink-600 dark:hover:text-pink-300"
                            >
                                <Icon className="h-[18px] w-[18px]" />
                            </a>
                        ))}
                    </motion.div>
                </div>

                <div className="hidden justify-center lg:col-span-5 lg:flex">
                    <motion.div style={{ y: crestY }} className="relative w-fit">
                        <div
                            className="absolute inset-0 scale-125 rounded-full bg-pink-500/15 blur-[70px]"
                            aria-hidden="true"
                        />
                        <div
                            className="absolute -inset-7 animate-spin-slow rounded-full border border-dashed border-pink-500/30"
                            aria-hidden="true"
                        />
                        <motion.div
                            whileHover={{ scale: 1.04, rotate: 2 }}
                            transition={{ type: "spring", stiffness: 200, damping: 14 }}
                            className="relative"
                        >
                            <Monogram size={270} className="rounded-[2rem]" />
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 md:block"
                aria-hidden="true"
            >
                <motion.span
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                   className="flex h-9 w-5 justify-center rounded-full border-2 border-pink-500/60 pt-1.5"
                >
                    <span className="h-1.5 w-1 rounded-full bg-pink-400" />
                </motion.span>
            </motion.div>
        </section>
    );
};

export default Hero;
