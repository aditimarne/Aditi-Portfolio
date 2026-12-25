import Marquee from "react-fast-marquee";
import { marqueeItems } from "../data/content";

export const EditorialMarquee = () => (
    <section
        aria-label="Highlights ticker"
        data-testid="editorial-marquee"
        className="relative border-y border-border bg-card/40"
    >
        <Marquee speed={28} pauseOnHover gradient={false}>
            {marqueeItems.map((item) => (
                <span
                    key={item}
                    className="flex items-center gap-8 pr-8 font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground"
                >
                    <span className="h-1.5 w-1.5 rotate-45 bg-teal-500/80" aria-hidden="true" />
                    <span>{item}</span>
                </span>
            ))}
        </Marquee>
        <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
            aria-hidden="true"
        />
        <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
            aria-hidden="true"
        />
    </section>
);

export default EditorialMarquee;
