import { motion } from "framer-motion";
import { Check, ExternalLink, Github, Image as ImageIcon, X } from "lucide-react";
import { useEffect } from "react";
import { getLenis } from "../lib/scroll";

export const ProjectModal = ({ project, onClose }) => {
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        const lenis = getLenis();
        lenis?.stop();
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            lenis?.start();
            document.body.style.overflow = prevOverflow;
        };
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm sm:p-6"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} details`}
            data-testid="project-modal-overlay"
        >
            <motion.div
                initial={{ opacity: 0, y: 32, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-8"
                data-testid="project-modal-panel"
            >
                <button
                    onClick={onClose}
                    autoFocus
                    data-testid="project-modal-close"
                    aria-label="Close project details"
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300"
                >
                    <X className="h-4 w-4" />
                </button>

                <p className="font-mono text-xs uppercase tracking-[0.28em] text-teal-600 dark:text-teal-400">
                    Project {project.index}
                </p>
                <h3 className="mt-3 pr-10 font-display text-2xl font-bold tracking-tight">{project.title}</h3>
                {project.tag ? (
                    <p className="mt-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">{project.tag}</p>
                ) : null}

                <div className="mt-6 aspect-[16/7] overflow-hidden rounded-xl border border-border bg-secondary/50">
                    {project.image ? (
                                <img
                                    src={project.image}
                                    alt={`${project.title} screenshot`}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center gap-2">
                                    <ImageIcon className="h-6 w-6 text-teal-500/70" />
                                    <p className="font-mono text-[11px] text-muted-foreground">
                                        Screenshot coming soon
                                    </p>
                                </div>
                            )}
                        </div>

                <h4 className="mt-7 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">What it does</h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                <h4 className="mt-7 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Highlights</h4>
                <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5 text-sm text-muted-foreground">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                            {h}
                        </li>
                    ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                        <span
                            key={t}
                            className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                    {project.links.map((l) => (
                        <a
                            key={l.url}
                            href={l.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid={`project-modal-live-${project.id}`}
                            className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-glow"
                        >
                            <ExternalLink className="h-3.5 w-3.5" />
                            {l.label}
                        </a>
                    ))}
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`project-modal-github-${project.id}`}
                        className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-muted-foreground transition-colors duration-300 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300"
                    >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ProjectModal;
