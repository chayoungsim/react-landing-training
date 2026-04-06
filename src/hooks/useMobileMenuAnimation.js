import { useEffect } from "react";
import gsap from "gsap";

export const useMobileMenuAnimation = (mobileMenuRef, isMobileMenuOpen) => {
    useEffect(() => {
        const menu = mobileMenuRef.current;
        if (!menu) return;

        // nav > ul > li: 1단계 li만 선택 (서브메뉴 li 제외)
        const items = menu.querySelectorAll("nav > ul > li");

        if (isMobileMenuOpen) {
            // 패널 슬라이드 시작 직후 stagger 등장
            gsap.fromTo(
                items,
                { x: 24, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.45,
                    ease: "power2.out",
                    stagger: 0.08,
                    delay: 0.15,
                }
            );
        } else {
            // 닫힐 때 즉시 초기화 → 다음 열림 시 재애니메이션 가능
            gsap.killTweensOf(items);
            gsap.set(items, { x: 24, opacity: 0 });
        }
    }, [isMobileMenuOpen, mobileMenuRef]);
};
