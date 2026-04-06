import { useEffect, useRef } from "react";
import gsap from "gsap";

const HeroSection = () => {
    const sectionRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // 1. 초기 상태 설정: 약간 확대되고 투명한 상태
        gsap.set(sectionRef.current, { scale: 1.1, opacity: 0 });

        // 2. 비디오가 재생 준비되면 실행될 함수
        const onCanPlay = () => {
            // 비디오 재생
            video.play();

            // 3. 애니메이션 실행: 원래 크기와 불투명도로 복귀
            gsap.to(sectionRef.current, {
                scale: 1,
                opacity: 1,
                duration: 1.5,
                ease: "power3.out",
            });
        };

        // 'canplay' 이벤트 리스너 추가
        video.addEventListener("canplay", onCanPlay);

        // 컴포넌트 언마운트 시 이벤트 리스너 제거 (메모리 누수 방지)
        return () => video.removeEventListener("canplay", onCanPlay);
    }, []);

    return (
        <div ref={sectionRef} className="hero-section">
            <div className="video-frame">
                <video ref={videoRef} preload="auto" muted loop playsInline>
                    <source type="video/mp4" src="/assets/home-teaser.mp4" />
                </video>
            </div>
        </div>
    );
};

export default HeroSection;
