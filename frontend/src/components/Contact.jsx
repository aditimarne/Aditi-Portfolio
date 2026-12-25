import { useState } from "react";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import { profile } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const inputClass =
    "w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-teal-500/60";

export const Contact = () => {
    const [status, setStatus] = useState("");
    const [fallbackHref, setFallbackHref] = useState("");

    const buildMailto = (name, email, message) => {
        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        return `mailto:${profile.email}?subject=${subject}&body=${body}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const name = (data.get("name") || "").toString().trim();
        const email = (data.get("email") || "").toString().trim();
        const message = (data.get("message") || "").toString().trim();
        if (!name || !email || !message) {
            setStatus("missing");
            return;
        }
        setStatus("sending");
        try {
            const resp = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message }),
            });
            if (!resp.ok) throw new Error("send failed");
            form.reset();
            setStatus("sent");
        } catch (err) {
            setFallbackHref(buildMailto(name, email, message));
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="scroll-mt-20 py-24 md:py-32" data-testid="contact-section">
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading index="06" eyebrow="Contact" title="Let's work together" />
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <Reveal data-testid="contact-channels">
                        <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                            I'm open to full-time fresher roles in Pune, Mumbai, Bangalore and Hyderabad. The fastest way to
                            reach me is email — send a message with the form, or connect with me on LinkedIn and GitHub.
                        </p>
                        <div className="mt-9 flex flex-col gap-4">
                            <a
                                href={`mailto:${profile.email}`}
                                data-testid="contact-email-link"
                                className="group inline-flex w-fit items-center gap-3 text-sm font-medium text-foreground"
                            >
                                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 group-hover:border-teal-500/50 group-hover:text-teal-600 dark:group-hover:text-teal-300">
                                    <Mail className="h-4 w-4" />
                                </span>
                                {profile.email}
                            </a>
                            <div className="mt-2 flex gap-3">
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="contact-linkedin-button"
                                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-semibold transition-colors duration-300 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300"
                                >
                                    <Linkedin className="h-4 w-4" />
                                    LinkedIn
                                </a>
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="contact-github-button"
                                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-semibold transition-colors duration-300 hover:border-teal-500/50 hover:text-teal-600 dark:hover:text-teal-300"
                                >
                                    <Github className="h-4 w-4" />
                                    GitHub
                                </a>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={0.12}>
                        <form
                            onSubmit={handleSubmit}
                            data-testid="contact-form"
                            className="space-y-5 rounded-2xl border border-border bg-card p-7 md:p-8"
                        >
                            <div>
                                <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Name
                                </label>
                                <input id="contact-name" name="name" type="text" required placeholder="Your name" data-testid="contact-input-name" className={inputClass} />
                            </div>
                            <div>
                                <label htmlFor="contact-email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Email
                                </label>
                                <input id="contact-email" name="email" type="email" required placeholder="you@example.com" data-testid="contact-input-email" className={inputClass} />
                            </div>
                            <div>
                                <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Message
                                </label>
                                <textarea id="contact-message" name="message" required rows={5} placeholder="Tell me about the role or project..." data-testid="contact-input-message" className={`${inputClass} resize-none`} />
                            </div>
                            <button
                                type="submit"
                                disabled={status === "sending"}
                                data-testid="contact-submit-button"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-500 py-3.5 text-sm font-semibold text-slate-950 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                <Send className="h-4 w-4" />
                                {status === "sending" ? "Sending..." : "Send Message"}
                            </button>
                            {status === "error" ? (
                                <p className="text-xs text-muted-foreground" data-testid="contact-status-message" aria-live="polite">
                                    Couldn't send just now —{" "}
                                    <a href={fallbackHref} data-testid="contact-mailto-fallback" className="text-teal-600 underline dark:text-teal-300">
                                        open your email app
                                    </a>{" "}
                                    instead, or try again shortly.
                                </p>
                            ) : (
                                <p className="text-xs text-muted-foreground" data-testid="contact-status-message" aria-live="polite">
                                    {status === "sent"
                                        ? "Message sent! I'll reply to the email address you provided."
                                        : status === "sending"
                                        ? "Sending your message..."
                                        : status === "missing"
                                        ? "Please fill in all three fields."
                                        : "Goes straight to my inbox — nothing is stored on this site."}
                                </p>
                            )}
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default Contact;
