import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Image as ImageIcon, Plus } from "lucide-react";
import { projects } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";

const MediaPlaceholder = ({ project, className = "" }) => (
    <div
        className={`relative flex flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-border bg-secondary/50 bg-grid ${className}`}
    >
        {project.image ? (
            <img
                src={project.image}
                alt={`${project.title} screenshot`}
                className="absolute inset-0 h-full w-full object-cover"
            />
        ) : (
            <>
                <ImageIcon className="h-7 w-7 text-teal-500/70" aria-hidden="true" />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Screenshot placeholder
                </p>
            </>
        )}
        <span className="absolute left-4 top-4 font-mono text-xs text-teal-600 dark:text-teal-400" aria-hidden="true">
            {project.index}
        </span>
    </div>
);

const LiveLinks = ({ project }) => (
    <>
        {project.links.map((l) => (
            <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                data-testid={`project-live-demo-${project.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-xs font-semibold text-teal-700 transition-colors duration-300 hover:bg-teal-500 hover:text-slate-950 dark:text-teal-300"
            >
                <ExternalLink className="h-3.5 w-3.5" />
                {l.label}
            </a>
        ))}
    </>
);

export const Projects = () => {
    const [openProject, setOpenProject] = useState(null);

    return (
        <section id="projects" className="scroll-mt-20 py-24 md:py-32" data-testid="projects-section">
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading
                    index="03"
                    eyebrow="Projects"
                    title="Selected work"
                    lead="Live, deployed builds — open any card for the full breakdown. GitHub buttons link to my profile for now."
                />
                <div className="grid gap-6 md:grid-cols-2">
                    {projects.map((p, i) => (
                        <Reveal
                            key={p.id}
                            delay={(i % 2) * 0.08}
                            className={i === 0 ? "md:col-span-2" : ""}
                        >
                            <article
                                role="button"
                                tabIndex={0}
                                aria-haspopup="dialog"
                                aria-label={`Open details for ${p.title}`}
                                data-testid={`project-card-${p.id}`}
                                onClick={() => setOpenProject(p)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        setOpenProject(p);
                                    }
                                }}
                                className={`group flex h-full cursor-pointer flex-col gap-6 rounded-2xl border border-border bg-card p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-glow md:p-8 ${
                                    i === 0 ? "lg:flex-row lg:items-center" : ""
                                }`}
                            >
                                <MediaPlaceholder
                                    project={p}
                                    className={`aspect-[16/9] w-full ${i === 0 ? "lg:max-w-sm lg:shrink-0" : ""}`}
                                />
                                <div className="flex flex-col">
                                    <h3 className="font-display text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-teal-600 dark:group-hover:text-teal-300 md:text-2xl">
                                        {p.title}
                                    </h3>
                                    {p.tag ? (
                                        <p className="mt-1.5 text-xs font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
                                            {p.tag}
                                        </p>
                                    ) : null}
                                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {p.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-[11px] font-medium text-muted-foreground"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="mt-7 flex flex-wrap items-center gap-2.5">
                                        <LiveLinks project={p} />
                                        <a
                                            href={p.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            data-testid={`project-github-${p.id}`}
                                            className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground transition-colors duration-300 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300"
                                        >
                                            <Github className="h-3.5 w-3.5" />
                                            GitHub
                                        </a>
                                        <span className="ml-auto hidden items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:inline-flex">
                                            Details
                                            <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
                                        </span>
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
            <AnimatePresence>
                {openProject && <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
