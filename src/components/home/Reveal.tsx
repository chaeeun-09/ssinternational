"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// 화면에 들어오면 아래에서 위로 한 번 올라오는 래퍼. delay(ms)로 순서를 줄 수 있음.
// 자바스크립트가 아직 없거나 "동작 줄이기" 설정이면 바로 보인다 (CSS에서 처리).
// variant "wipe": 아래에서 위로 면이 걷히며 나타남 (rise와 다른 움직임)
// variant "draw": 래퍼 자체는 그대로 두고 안의 선(.v4-timeline-line)이 그려지는 용도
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
      className={[
        "v4-reveal",
        variant === "wipe" ? "v4-wipe" : "",
        variant === "draw" ? "v4-draw" : "",
        shown ? "is-shown" : "",
      ].filter(Boolean).join(" ")}
      style={{ "--v4-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
