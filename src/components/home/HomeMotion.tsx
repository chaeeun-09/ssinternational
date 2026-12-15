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
    return () => observer.disconnect();
  }, []);

  return null;
}
