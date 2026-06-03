import { useEffect, useRef } from "react";
import gsap from "gsap";
import ma9Logo from "../../assets/ma9-logo.png";
import "./LoadingSplash.scss";

export const LoadingSplash = ({ onComplete }: { onComplete: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: onComplete,
    });

    tl.fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.8, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(1.5)" },
    )
      .fromTo(
        textRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
        "-=0.4",
      )
      .to([logoRef.current, textRef.current], {
        opacity: 0,
        y: -30,
        duration: 0.5,
        delay: 0.8,
        ease: "power2.in",
      })
      .to(containerRef.current, {
        yPercent: -100,
        duration: 0.7,
        ease: "power4.inOut",
      });
  }, [onComplete]);

  return (
    <div className="splash-screen" ref={containerRef}>
      <div className="splash-content">
        <img ref={logoRef} src={ma9Logo} alt="MA9 Logo" className="splash-logo" />
        <h1 ref={textRef}>GERENCIADOR DE PRODUTOS</h1>
      </div>
    </div>
  );
};
