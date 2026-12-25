import { Github, Linkedin, Mail } from "lucide-react";
import { navLinks, profile } from "../data/content";
import Monogram from "./Monogram";
import { scrollToId } from "../lib/scroll";

export const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer className="border-t border-border py-12" data-testid="footer">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-6 md:flex-row">
                <div className="flex items-center gap-3" data-testid="footer-brand">
                    <Monogram size={34} className="rounded-lg" />
                    <div>
                        <p className="text-sm font-semibold">© {year} {profile.name}</p>
                        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                            {profile.location}
                        </p>
                    </div>
                </div>
                <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Footer">
                    {navLinks.map((l) => (
                        <button
                            key={l.id}
                            onClick={() => scrollToId(l.id)}
                            data-testid={`footer-link-${l.id}`}
                            className="text-xs text-muted-foreground transition-colors duration-300 hover:text-teal-600 dark:hover:text-teal-300"
                        >
                            {l.label}
                        </button>
                    ))}
                </nav>
                <div className="flex gap-3">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-testid="footer-github-link" className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300">
                        <Github className="h-4 w-4" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-testid="footer-linkedin-link" className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300">
                        <Linkedin className="h-4 w-4" />
                    </a>
                    <a href={`mailto:${profile.email}`} aria-label="Email" data-testid="footer-email-link" className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300">
                        <Mail className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
