"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// 화면에 들어오면 아래에서 위로 한 번 올라오는 래퍼. delay(ms)로 순서를 줄 수 있음.
// 자바스크립트가 아직 없거나 "동작 줄이기" 설정이면 바로 보인다 (CSS에서 처리).
export default function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={shown ? "v4-reveal is-shown" : "v4-reveal"}
      style={{ "--v4-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
