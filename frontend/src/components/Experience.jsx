import { experience } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export const Experience = () => (
    <section id="experience" className="scroll-mt-20 py-24 md:py-32" data-testid="experience-section">
        <div className="mx-auto max-w-6xl px-6">
            <SectionHeading index="04" eyebrow="Experience" title="Where I've worked" />
            <div className="relative max-w-3xl">
                <span
                    className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-pink-500/60 via-border to-transparent"
                    aria-hidden="true"
                />
                <div className="space-y-14">
                    {experience.map((job, i) => (
                        <Reveal key={job.id} delay={i * 0.1} className="relative pl-8 md:pl-12" data-testid={`experience-item-${job.id}`}>
                            <span
                                className="absolute left-0 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-pink-400 shadow-[0_0_14px_rgba(236,72,153,0.9)]]"
                                aria-hidden="true"
                            />
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-pink-600 dark:text-pink-400">
                                {job.period}
                            </p>
                            <h3 className="mt-3 font-display text-xl font-semibold tracking-tight md:text-2xl">{job.role}</h3>
                            <p className="mt-1.5 text-sm text-muted-foreground">
                                {job.org} · {job.location}
                            </p>
                            <ul className="mt-5 space-y-2.5">
                                {job.bullets.map((b) => (
                                    <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                                        <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-pink-500/70" aria-hidden="true" />
                                        {b}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

export default Experience;
