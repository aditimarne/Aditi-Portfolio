let lenisInstance = null;

export const setLenis = (instance) => {
    lenisInstance = instance;
};

export const getLenis = () => lenisInstance;

export const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisInstance) {
        lenisInstance.scrollTo(el, { offset: -76, duration: 1.2 });
    } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
};

export const scrollToTop = () => {
    if (lenisInstance) {
        lenisInstance.scrollTo(0, { duration: 1.2 });
    } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
};
