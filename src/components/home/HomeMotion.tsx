"use client";

import { useEffect, useLayoutEffect } from "react";

// 메인 페이지의 [data-reveal] 요소를 화면에 들어올 때 한 번 나타나게 함.
// 자바스크립트가 돌기 전에는 모든 내용이 그대로 보인다 (숨김은 마운트 뒤에만 적용).
// 동작 줄이기 설정이면 아무것도 하지 않음.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function HomeMotion() {
  useIsomorphicLayoutEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(document.querySelectorAll<HTMLElement>(".dr [data-reveal]"));
    const viewH = window.innerHeight;

    // 이미 화면 안에 있는 요소는 숨기지 않음 (첫 화면 깜빡임 방지)
    const pending = items.filter((el) => el.getBoundingClientRect().top > viewH * 0.92);
    pending.forEach((el) => el.classList.add("is-armed"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("is-shown");
          el.classList.remove("is-armed");
          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    pending.forEach((el) => observer.observe(el));

    // 실적 숫자: 화면에 들어오면 0부터 세어 올라감 (첫 화면 밖에 있는 숫자만)
    const counters = Array.from(document.querySelectorAll<HTMLElement>(".dr [data-count]")).filter(
      (el) => el.getBoundingClientRect().top > viewH * 0.92,
    );
    const frames: number[] = [];
    const format = (n: number) => String(n).padStart(2, "0");
    counters.forEach((el) => (el.textContent = format(0)));
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          countObserver.unobserve(el);
          const target = Number(el.dataset.count) || 0;
          const start = performance.now();
          const duration = 1400;
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = format(Math.round(target * eased));
            if (t < 1) frames.push(requestAnimationFrame(tick));
          };
          frames.push(requestAnimationFrame(tick));
        });
      },
      { threshold: 0.4 },
    );
    counters.forEach((el) => countObserver.observe(el));

    return () => {
      observer.disconnect();
      countObserver.disconnect();
      frames.forEach((f) => cancelAnimationFrame(f));
      counters.forEach((el) => (el.textContent = format(Number(el.dataset.count) || 0)));
    };
  }, []);

  return null;
}
