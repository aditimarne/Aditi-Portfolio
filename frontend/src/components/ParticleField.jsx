import { useEffect, useRef } from "react";

const ParticleField = ({ theme = "dark" }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let raf = 0;
        let running = true;
        let particles = [];
        const mouse = { x: -9999, y: -9999 };
        const LINK_DIST = 110;

        const palette =
            theme === "light"
                ? { dot: "13, 148, 136", line: "13, 148, 136", alpha: 0.55 }
                : { dot: "45, 212, 191", line: "20, 184, 166", alpha: 0.5 };

        const resize = () => {
            const rect = canvas.parentElement.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            canvas.style.width = `${rect.width}px`;
            canvas.style.height = `${rect.height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.min(52, Math.floor((rect.width * rect.height) / 26000));
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * rect.width,
                y: Math.random() * rect.height,
                vx: (Math.random() - 0.5) * 0.28,
                vy: (Math.random() - 0.5) * 0.28,
                r: Math.random() * 1.6 + 0.7,
            }));
        };

        const tick = () => {
            if (!running) return;
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;
            ctx.clearRect(0, 0, w, h);

            for (const p of particles) {
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 140 && dist > 0.01) {
                    p.vx += (dx / dist) * 0.012;
                    p.vy += (dy / dist) * 0.012;
                }
                p.vx = Math.max(-0.45, Math.min(0.45, p.vx));
                p.vy = Math.max(-0.45, Math.min(0.45, p.vy));
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < -10) p.x = w + 10;
                if (p.x > w + 10) p.x = -10;
                if (p.y < -10) p.y = h + 10;
                if (p.y > h + 10) p.y = -10;
            }

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const a = particles[i];
                    const b = particles[j];
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < LINK_DIST) {
                        const o = (1 - d / LINK_DIST) * 0.28 * palette.alpha;
                        ctx.strokeStyle = `rgba(${palette.line}, ${o})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }
            for (const p of particles) {
                ctx.fillStyle = `rgba(${palette.dot}, ${palette.alpha})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            }
            raf = requestAnimationFrame(tick);
        };

        const onMouse = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };
        const onLeave = () => {
            mouse.x = -9999;
            mouse.y = -9999;
        };

        resize();
        raf = requestAnimationFrame(tick);
        const io = new IntersectionObserver(
            ([entry]) => {
                running = entry.isIntersecting;
                if (running) raf = requestAnimationFrame(tick);
            },
            { threshold: 0 }
        );
        io.observe(canvas);
        window.addEventListener("resize", resize);
        canvas.parentElement.addEventListener("mousemove", onMouse);
        canvas.parentElement.addEventListener("mouseleave", onLeave);

        return () => {
            running = false;
            cancelAnimationFrame(raf);
            io.disconnect();
            window.removeEventListener("resize", resize);
            canvas.parentElement?.removeEventListener("mousemove", onMouse);
            canvas.parentElement?.removeEventListener("mouseleave", onLeave);
        };
    }, [theme]);

    return <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />;
};

export default ParticleField;
