import { useEffect, useRef } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// 플러그인 등록
gsap.registerPlugin(ScrollTrigger);



const ClipPath = () => {

    const triggerRef = useRef(null);
    const videoRef = useRef(null);    

    useEffect(() => {

        const video = videoRef.current;
        if (!video) return;
        
        const st = ScrollTrigger.create({
            trigger: triggerRef.current,
            start: "top top",
            end: "bottom top",
            onEnter: () => {
                triggerRef.current?.classList.add("fullScreen")
                video.play();
            },
            onLeaveBack: () => {
                triggerRef.current?.classList.remove("fullScreen")
                video.pause();
            }, 
        })

        return () => {
            st.kill(); //ScrollTrigger 인스턴스 정리
        }


    }, []);



  return (
    <div className="trigger" ref={triggerRef}>
        <div className="path">
            <div className="video-frame">
                <video ref={videoRef} preload="auto" muted loop playsInline>
                    <source type="video/mp4" src="/assets/home-teaser.mp4" />
                </video>
            </div>
        </div>
    </div>
  )
}

export default ClipPath