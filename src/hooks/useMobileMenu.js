import { useState, useEffect } from "react";

export const useMobileMenu = (mobileMenuRef, mobileMenuBackdropRef) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const mobileMenu = mobileMenuRef.current;
        const backdrop = mobileMenuBackdropRef.current;
        const body = document.body;

        if (!mobileMenu || !backdrop) return;

        if (isMobileMenuOpen) {
            mobileMenu.classList.add("is-open");
            backdrop.classList.add("is-open");
            body.classList.add("is-menu-open");
        } else {
            mobileMenu.classList.remove("is-open");
            backdrop.classList.remove("is-open");
            body.classList.remove("is-menu-open");
        }

        const closeMenu = () => setIsMobileMenuOpen(false);
        backdrop.addEventListener("click", closeMenu);

        return () => {
            backdrop.removeEventListener("click", closeMenu);
            body.classList.remove("is-menu-open");
        };
    }, [isMobileMenuOpen, mobileMenuRef, mobileMenuBackdropRef]);

    const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

    return { isMobileMenuOpen, toggleMobileMenu };
};
