import Reveal from "./Reveal";

export const SectionHeading = ({ index, eyebrow, title, lead, testid }) => (
    <div className="mb-14 md:mb-20" data-testid={testid}>
        <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-teal-500 dark:text-teal-400">
                {index} — {eyebrow}
            </p>
        </Reveal>
        <Reveal delay={0.08}>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {title}
            </h2>
        </Reveal>
        {lead ? (
            <Reveal delay={0.16}>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{lead}</p>
            </Reveal>
        ) : null}
    </div>
);

export default SectionHeading;
