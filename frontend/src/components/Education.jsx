import { GraduationCap, BadgeCheck, Trophy } from "lucide-react";
import { education } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const ICONS = { BadgeCheck, Trophy };

export const Education = () => (
    <section id="education" className="scroll-mt-20 py-24 md:py-32" data-testid="education-section">
        <div className="mx-auto max-w-6xl px-6">
            <SectionHeading index="05" eyebrow="Education" title="Education and achievements" />
            <div className="grid gap-5 md:grid-cols-5">
                <Reveal
                    data-testid="education-degree-card"
                    className="rounded-2xl border border-border bg-card p-7 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-glow md:col-span-3 md:p-9"
                >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-teal-600 dark:text-teal-300">
                        <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Degree</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{education.degree.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {education.degree.university} — {education.degree.college}
                    </p>
                    <p className="mt-5 inline-flex rounded-full border border-teal-500/25 bg-teal-500/10 px-4 py-1.5 font-mono text-xs text-teal-700 dark:text-teal-300">
                        {education.degree.period}
                    </p>
                </Reveal>
                <div className="flex flex-col gap-5 md:col-span-2">
                    {education.items.map((item, i) => {
                        const Icon = ICONS[item.icon] || BadgeCheck;
                        const isPrize = item.id === "webathon";
                        return (
                            <Reveal
                                key={item.id}
                                delay={0.1 + i * 0.1}
                                data-testid={`education-item-${item.id}`}
                                className={`flex-1 rounded-2xl border bg-card p-7 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-glow ${
                                    isPrize
                                        ? "border-teal-500/40"
                                        : "border-border hover:border-teal-500/40"
                                }`}
                            >
                                <div
                                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                                        isPrize
                                            ? "bg-teal-500/15 text-teal-500"
                                            : "bg-accent text-teal-600 dark:text-teal-300"
                                    }`}
                                >
                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                </div>
                                <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{item.title}</h3>
                                <p className="mt-1.5 text-sm text-muted-foreground">{item.org}</p>
                                <p className="mt-3 font-mono text-xs text-teal-600 dark:text-teal-400">{item.period}</p>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </div>
    </section>
);

export default Education;
