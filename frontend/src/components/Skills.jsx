import { Layout, Server, Database, Cloud, Brain, Wrench } from "lucide-react";
import { skillGroups } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const ICONS = { Layout, Server, Database, Cloud, Brain, Wrench };

export const Skills = () => (
    <section id="skills" className="scroll-mt-20 py-24 md:py-32" data-testid="skills-section">
        <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
                index="02"
                eyebrow="Skills"
                title="Tools of the trade"
                lead="Grouped by discipline — no percentage bars, just the stack I use to design, build and ship full-stack applications."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {skillGroups.map((group, i) => {
                    const Icon = ICONS[group.icon] || Wrench;
                    return (
                        <Reveal
                            key={group.id}
                            delay={(i % 3) * 0.08}
                            data-testid={`skill-card-${group.id}`}
                            className="h-full rounded-2xl border border-border bg-card p-7 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-glow"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-teal-600 dark:text-teal-300">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <h3 className="mt-5 font-display text-lg font-semibold">{group.name}</h3>
                            <div className="mt-5 flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors duration-300 hover:border-teal-500/40 hover:text-teal-600 dark:hover:text-teal-300"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </Reveal>
                    );
                })}
            </div>
        </div>
    </section>
);

export default Skills;
