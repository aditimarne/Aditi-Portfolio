import { useEffect, useState } from "react";

const TypingLine = ({ phrases, className = "" }) => {
    const [text, setText] = useState("");
    const [phraseIdx, setPhraseIdx] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const current = phrases[phraseIdx];
        let timeout;
        if (!deleting && text === current) {
            timeout = setTimeout(() => setDeleting(true), 2200);
        } else if (deleting && text === "") {
            setDeleting(false);
            setPhraseIdx((i) => (i + 1) % phrases.length);
            return;
        } else {
            const speed = deleting ? 35 : 65;
            timeout = setTimeout(
                () => {
                    setText(
                        deleting
                            ? current.slice(0, text.length - 1)
                            : current.slice(0, text.length + 1)
                    );
                },
                speed
            );
        }
        return () => clearTimeout(timeout);
    }, [text, deleting, phraseIdx, phrases]);

    return (
        <p className={`font-mono text-teal-600 dark:text-teal-400 ${className}`} aria-live="polite">
            <span className="mr-2 select-none text-slate-400 dark:text-slate-500">&gt;</span>
            {text}
            <span
                className="ml-1 inline-block h-5 w-[2px] translate-y-[3px] animate-pulse bg-teal-500 dark:bg-teal-400"
                aria-hidden="true"
            />
        </p>
    );
};

export default TypingLine;
