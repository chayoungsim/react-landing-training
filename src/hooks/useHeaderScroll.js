import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useHeaderScroll = (headerRef, isMobileMenuOpen) => {
    // ref로 관리하여 값 변경 시 ScrollTrigger 재생성 방지
    const isMobileMenuOpenRef = useRef(isMobileMenuOpen);

    useEffect(() => {
        isMobileMenuOpenRef.current = isMobileMenuOpen;
    }, [isMobileMenuOpen]);

    useEffect(() => {
        const header = headerRef.current;
        if (!header) return;

        const st = ScrollTrigger.create({
            start: "top top",
            end: 99999,
            onUpdate: (self) => {
                if (isMobileMenuOpenRef.current) return; // 모바일 메뉴가 열려있으면 스크롤 애니메이션 비활성화

                // self.scroll()로 현재 스크롤 위치를 올바르게 가져옴
                if (self.scroll() > 10) {
                    header.classList.add("is-scrolled");
                    // 스크롤 방향에 따라 down/up 클래스 토글
                    if (self.direction === 1) {
                        header.classList.add("down");
                        header.classList.remove("up");
                    } else {
                        header.classList.add("up");
                        header.classList.remove("down");
                    }
                } else {
                    // 최상단일 경우 모든 관련 클래스 제거
                    header.classList.remove("is-scrolled");
                    header.classList.remove("down");
                    header.classList.remove("up");
                }
            },
        });

        return () => st.kill();
    }, [headerRef]);
};
