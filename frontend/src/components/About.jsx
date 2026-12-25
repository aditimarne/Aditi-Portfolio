import { useEffect, useState } from "react";
import { MapPin, Rocket } from "lucide-react";
import { about } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const cardClass =
    "rounded-2xl border border-border bg-card p-7 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-glow md:p-9";

const IstClock = () => {
    const [time, setTime] = useState("");
    useEffect(() => {
        const fmt = new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            timeZone: "Asia/Kolkata",
        });
        const update = () => setTime(fmt.format(new Date()));
        update();
        const id = setInterval(update, 1000);
        return () => clearInterval(id);
    }, []);
    return (
        <p className="mt-4 font-mono text-4xl font-semibold tracking-tight text-teal-600 dark:text-teal-300" data-testid="about-ist-clock">
            {time}
            <span className="ml-2 align-middle font-sans text-xs font-normal text-muted-foreground">IST (UTC+05:30)</span>
        </p>
    );
};

export const About = () => (
    <section id="about" className="scroll-mt-20 py-24 md:py-32" data-testid="about-section">
        <div className="mx-auto max-w-6xl px-6">
            <SectionHeading index="01" eyebrow="About" title="Engineering with intent" />
            <div className="grid gap-5 md:grid-cols-3">
                <Reveal className={`${cardClass} md:col-span-2`} data-testid="about-card-narrative">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal-600 dark:text-teal-400">Who I am</p>
                    <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {about.paragraph}
                    </p>
                </Reveal>
                <Reveal delay={0.1} className={cardClass} data-testid="about-card-location">
                    <MapPin className="h-6 w-6 text-teal-500" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-xl font-semibold">Pune, India</h3>
                    <IstClock />
                    <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Open to roles in</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {about.openTo.map((city) => (
                            <span
                                key={city}
                                className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground"
                            >
                                {city}
                            </span>
                        ))}
                    </div>
                </Reveal>
                <Reveal delay={0.05} className={`${cardClass} md:col-span-3`} data-testid="about-card-deployment">
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div>
                            <Rocket className="h-6 w-6 text-teal-500" aria-hidden="true" />
                            <h3 className="mt-4 font-display text-xl font-semibold">I deploy my own projects</h3>
                            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                                End to end, with Docker, Nginx and HTTPS — the same stack I use to ship my live apps.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2 md:max-w-md md:justify-end">
                            {about.platforms.map((p) => (
                                <span
                                    key={p}
                                    className="rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-700 dark:text-teal-300"
                                >
                                    {p}
                                </span>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </div>
    </section>
);

export default About;
