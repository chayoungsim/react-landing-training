import { useEffect } from "react";

export const useGnbHover = (headerRef, navRef) => {
    useEffect(() => {
        const header = headerRef.current;
        const nav = navRef.current;
        if (!header || !nav) return;

        const showSubmenu = () => header.classList.add("is-show");
        const hideSubmenu = (e) => {
            if (e.type === "focusout" && nav.contains(e.relatedTarget)) {
                return;
            }
            header.classList.remove("is-show");
        };

        nav.addEventListener("mouseenter", showSubmenu);
        nav.addEventListener("mouseleave", hideSubmenu);
        nav.addEventListener("focusin", showSubmenu);
        nav.addEventListener("focusout", hideSubmenu);

        return () => {
            nav.removeEventListener("mouseenter", showSubmenu);
            nav.removeEventListener("mouseleave", hideSubmenu);
            nav.removeEventListener("focusin", showSubmenu);
            nav.removeEventListener("focusout", hideSubmenu);
        };
    }, [headerRef, navRef]);
};
