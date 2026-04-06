import { useEffect } from "react";
import gsap from "gsap";

export const useMobileSubmenu = (mobileMenuRef, isMobileMenuOpen) => {
    // 메뉴 닫힐 때 모든 서브메뉴 초기화
    useEffect(() => {
        if (isMobileMenuOpen) return;

        const menu = mobileMenuRef.current;
        if (!menu) return;

        menu.querySelectorAll("nav > ul > li.is-open").forEach((li) => {
            const submenu = li.querySelector("ul");
            if (submenu) {
                gsap.killTweensOf(submenu);
                gsap.set(submenu, { height: 0 });
            }
            li.classList.remove("is-open");
        });
    }, [isMobileMenuOpen, mobileMenuRef]);

    // 서브메뉴 클릭 핸들러 등록
    useEffect(() => {
        const menu = mobileMenuRef.current;
        if (!menu) return;

        // 서브메뉴(ul)를 가진 부모 li의 첫 번째 a 링크만 대상
        const parentItems = [...menu.querySelectorAll("nav > ul > li")].filter(
            (li) => li.querySelector("ul")
        );

        const handleClick = (e) => {
            e.preventDefault();

            const li = e.currentTarget.closest("li");
            const submenu = li.querySelector("ul");
            const isOpen = li.classList.contains("is-open");

            if (isOpen) {
                // 닫기: 높이 0으로 슬라이드업
                gsap.to(submenu, {
                    height: 0,
                    duration: 0.3,
                    ease: "power2.inOut",
                });
                li.classList.remove("is-open");
            } else {
                // 열기: 자연 높이 측정 후 슬라이드다운
                gsap.set(submenu, { height: "auto" });
                const naturalHeight = submenu.offsetHeight;
                gsap.fromTo(
                    submenu,
                    { height: 0 },
                    { height: naturalHeight, duration: 0.35, ease: "power2.out" }
                );
                li.classList.add("is-open");
            }
        };

        parentItems.forEach((li) => {
            const link = li.querySelector(":scope > a");
            if (link) link.addEventListener("click", handleClick);
        });

        return () => {
            parentItems.forEach((li) => {
                const link = li.querySelector(":scope > a");
                if (link) link.removeEventListener("click", handleClick);
            });
        };
    }, [mobileMenuRef]);
};
