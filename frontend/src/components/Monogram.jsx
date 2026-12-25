import { useId } from "react";

export const Monogram = ({ size = 48, className = "" }) => {
    const id = useId().replace(/:/g, "");
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            className={className}
            role="img"
            aria-label="AM monogram — Aditi Ajay Marne"
        >
            <defs>
                <linearGradient id={`am-${id}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#2dd4bf" />
                    <stop offset="1" stopColor="#0f766e" />
                </linearGradient>
            </defs>
            <rect x="3" y="3" width="94" height="94" rx="20" fill="hsl(204 33% 5%)" />
            <rect
                x="5"
                y="5"
                width="90"
                height="90"
                rx="18"
                fill="none"
                stroke={`url(#am-${id})`}
                strokeOpacity="0.5"
                strokeWidth="2"
            />
            <path
                d="M26 72 L40 30 L54 72"
                stroke={`url(#am-${id})`}
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path d="M32.5 58.5 H47.5" stroke="#2dd4bf" strokeWidth="4.5" strokeLinecap="round" />
            <path
                d="M54 72 V30 L67 50 L80 30 V72"
                stroke={`url(#am-${id})`}
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

export default Monogram;
