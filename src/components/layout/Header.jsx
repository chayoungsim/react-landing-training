import { useEffect, useRef } from "react";
import Gnb from "./Gnb";
import { Link, useLocation } from "react-router-dom";
import { useHeaderScroll } from "../../hooks/useHeaderScroll.js";
import { useGnbHover } from "../../hooks/useGnbHover";
import { useMobileMenu } from "../../hooks/useMobileMenu";
import { useMobileMenuAnimation } from "../../hooks/useMobileMenuAnimation";
import { useMobileSubmenu } from "../../hooks/useMobileSubmenu";

const Header = () => {
    const headerRef = useRef(null);
    const navRef = useRef(null);
    const mobileMenuRef = useRef(null);
    const mobileMenuBackdropRef = useRef(null);
    const location = useLocation(); // 현재 경로 정보를 가져옵니다.

    // 1. 모바일 메뉴 훅
    const { isMobileMenuOpen, toggleMobileMenu } = useMobileMenu(
        mobileMenuRef,
        mobileMenuBackdropRef,
    );

    // 2. 헤더 스크롤 애니메이션 훅
    useHeaderScroll(headerRef, isMobileMenuOpen);

    // 3. 모바일 메뉴 아이템 stagger 입장 애니메이션 훅
    useMobileMenuAnimation(mobileMenuRef, isMobileMenuOpen);

    // 4. 모바일 서브메뉴 토글 애니메이션 훅
    useMobileSubmenu(mobileMenuRef, isMobileMenuOpen);

    // 4. GNB 호버/포커스 훅
    useGnbHover(headerRef, navRef);

    // 5. 페이지 경로에 따라 헤더 클래스를 변경하는 로직
    useEffect(() => {
        const header = headerRef.current;
        if (!header) return;

        // 페이지에 hasTopVisual 요소가 있는지 확인
        const hasTopVisual = document.querySelector(".hasTopVisual");

        if (hasTopVisual) {
            header.classList.add("isWhite");
        } else {
            header.classList.remove("isWhite");
        }
        // location.pathname이 변경될 때마다 이 useEffect가 다시 실행됩니다.
    }, [location.pathname]);

    return (
        <header ref={headerRef} className="header">
            <div className="header__inner">
                <h1 className="header__logo">
                    <Link to="/"><span className="header__logo-text">Logo</span></Link>
                </h1>
                <nav className="header__nav" role="navigation" aria-label="주요 메뉴">
                    <div className="gnb__wrap" ref={navRef}>
                        <Gnb />
                    </div>
                </nav>
                <div className="header__utils">
                    <button
                        className="header__utils--mobile"
                        type="button"
                        aria-label="모바일 메뉴 열기"
                        aria-expanded={isMobileMenuOpen} // isMobileMenuOpen 상태에 따라 변경
                        aria-controls="mobileMenu"
                        onClick={toggleMobileMenu} // 클릭 시 상태 토글
                    >
                        <span className="blind">메뉴</span>
                        <span className="hamburger" aria-hidden="true">
                            <span></span>
                            <span></span>
                            <span></span>
                        </span>
                    </button>
                </div>
            </div>
            <aside ref={mobileMenuRef} id="mobileMenu" className="mobile-menu">
                {/* mobileMenuRef 연결 및 id 추가 */}
                <nav role="navigation" aria-label="모바일 내비게이션">
                    <Gnb />
                </nav>
            </aside>
            <div
                ref={mobileMenuBackdropRef}
                className="mobile-menu-backdrop"
                aria-hidden={!isMobileMenuOpen}
            ></div>
        </header>
    );
};

export default Header;
