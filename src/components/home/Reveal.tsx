"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// 자바스크립트가 실행되기 전에는 내용이 그대로 보인다 (숨김 스타일 없음).
// 마운트되면 (동작 줄이기 설정이 아닐 때) 숨김 상태로 바꾸고, 화면에 들어오면 한 번 나타낸다.
// variant "rise": 아래에서 위로 올라옴
// variant "wipe": 아래에서 위로 면이 걷히며 나타남
// variant "draw": 래퍼는 그대로 두고 안의 선(.v4-timeline-line)이 그려지는 용도
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Reveal({
  children,
  delay = 0,
  variant = "rise",
}: {
  children: ReactNode;
  delay?: number;
  variant?: "rise" | "wipe" | "draw";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // 화면에 그려지기 전(layout effect 단계)에 숨김을 적용해 깜빡임을 막음
    setArmed(true);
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

  const classes = [
    "v4-reveal",
    variant === "wipe" ? "v4-wipe" : "",
    variant === "draw" ? "v4-draw" : "",
    armed && !shown ? "is-armed" : "",
    shown ? "is-shown" : "",
  ].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} style={{ "--v4-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
