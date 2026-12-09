import Image from "next/image";
import Link from "next/link";
import { businessOverview, company, history } from "@/lib/publicContent";
import Reveal from "@/components/home/Reveal";

export const metadata = { title: "경호·경비 전문기업" };

const heroPhoto = businessOverview.security.photo;

// 번호 카드 3개 (핵심 서비스)
const coreServices = [
  {
    no: "01",
    title: "경호·경비·보안",
    href: "/services/security",
    photo: { src: `/company/business/${businessOverview.security.photo.file}.jpg`, alt: businessOverview.security.photo.alt },
    desc: businessOverview.security.description,
  },
  {
    no: "02",
    title: "기계경비",
    href: "/services/security",
    photo: { src: "/company/fields/139945233.jpg", alt: "기둥에 설치된 실외 CCTV 두 대" },
    desc: "CCTV관제, 감지기 등 기계경비 시스템으로 현장 상황을 살핍니다.",
  },
  {
    no: "03",
    title: "인력경비",
    href: "/services/security",
    photo: { src: "/company/fields/930552948.jpg", alt: "경비 근무복을 입은 사람의 뒷모습" },
    desc: "출입통제, 신변보호 등 현장에 맞는 인력을 배치합니다.",
  },
] as const;

// 아이콘 카드 4개 (세부 서비스). 실제 사업 내용에서 가져옴
const detailServices = [
  { title: "신변보호", desc: "중요 인물의 이동과 일상 안전을 지킵니다." },
  { title: "행사 안전관리", desc: "행사 교통통제, 주정차 관리, 안전관리를 맡습니다." },
  { title: "기계경비", desc: "CCTV 관제와 감지기로 이상 상황을 알립니다." },
  { title: "병원·시설 경비", desc: "병원과 주요 시설의 출입과 보안을 관리합니다." },
] as const;

// 연혁: 최신이 위로 오도록 그룹을 펼친 목록
const timelineItems = history.flatMap(({ items }) => items as readonly (readonly [string, string])[]);

const detailIcons = [
  <path key="shield" d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />,
  <g key="event"><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M4 10h16" /></g>,
  <g key="cctv"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></g>,
  <g key="hospital"><path d="M12 6v12M6 12h12" /></g>,
];

export default function Home() {
  return (
    <main data-home-v4>
      <style>{homeStyles}</style>

      {/* 히어로 */}
      <section className="v4-hero" aria-labelledby="home-title">
        <div className="v4-hero-media">
          <Image src={`/company/business/${heroPhoto.file}.jpg`} alt="" fill preload sizes="100vw" />
        </div>
        <div className="v4-wrap v4-hero-copy">
          <p className="v4-eyebrow">경호 · 경비 전문기업</p>
          <h1 id="home-title">사람과 시설을 지키는<br />경호·경비 전문기업</h1>
          <p className="v4-lead">
            {company.name}은 경호·경비, 신변보호, 기계경비 서비스를 제공합니다. 현장에 맞는 인력과 장비로 안전을 책임집니다.
          </p>
          <div className="v4-actions">
            <Link href="/quote" className="v4-btn v4-btn-solid">상담 문의하기</Link>
            <a href={company.phoneHref} className="v4-btn v4-btn-line">전화 상담 {company.phone}</a>
          </div>
        </div>
        <a href="#intro" className="v4-scroll-cue" aria-label="아래로 스크롤해 회사 소개 보기">
          <span>SCROLL</span>
          <span className="v4-scroll-arrow" aria-hidden="true" />
        </a>
      </section>

      {/* 회사 소개 + 핵심 서비스 3개 */}
      <section id="intro" className="v4-section" aria-labelledby="intro-title">
        <div className="v4-wrap">
          <Reveal>
            <header className="v4-heading">
              <h2 id="intro-title">회사 소개</h2>
              <p>{company.description}. 현장에 맞는 인력 배치와 관리 체계로 고객의 안전을 지킵니다.</p>
            </header>
          </Reveal>
          <ul className="v4-core">
            {coreServices.map((item, index) => (
              <li key={item.no}>
                <Reveal delay={150 + index * 150}>
                <Link href={item.href} className="v4-core-card">
                  <span className="v4-core-photo">
                    <Image
                      src={item.photo.src}
                      alt={item.photo.alt}
                      fill
                      sizes="(max-width: 720px) 100vw, 33vw"
                    />
                  </span>
                  <span className="v4-core-no">{item.no}</span>
                  <span className="v4-core-title">{item.title}</span>
                  <span className="v4-core-desc">{item.desc}</span>
                </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 세부 서비스 4개 */}
      <section className="v4-section v4-section-gray" aria-labelledby="services-title">
        <div className="v4-wrap">
          <header className="v4-heading">
            <h2 id="services-title">제공 서비스</h2>
            <p>현장의 위험을 사전에 줄이는 경호·경비 서비스입니다.</p>
          </header>
          <ul className="v4-detail">
            {detailServices.map((item, index) => (
              <li key={item.title}>
                <Reveal variant="wipe" delay={index * 120}>
                  <Link href="/services/security" className="v4-detail-card">
                    <svg viewBox="0 0 24 24" aria-hidden="true">{detailIcons[index]}</svg>
                    <span className="v4-detail-title">{item.title}</span>
                    <span className="v4-detail-desc">{item.desc}</span>
                    <span className="v4-detail-more">자세히 보기 →</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 회사 연혁: 세로선이 그려지며 항목이 하나씩 나타남 */}
      <section className="v4-section" aria-labelledby="history-title">
        <div className="v4-wrap v4-history">
          <header className="v4-heading">
            <h2 id="history-title">회사 연혁</h2>
            <p className="v4-license">경비업 허가번호 · 사업자등록번호 [확인필요]</p>
          </header>
          <Reveal variant="draw">
            <div className="v4-timeline-wrap">
              <span className="v4-timeline-line" aria-hidden="true" />
              <ol className="v4-timeline">
                {timelineItems.map(([date, text], index) => (
                  <li key={`${date}-${text}`}>
                    <Reveal delay={300 + index * 200}>
                      <div className="v4-tl-row">
                        <time dateTime={date.replace(/\s*~.*/, "")}>{date}</time>
                        <span className="v4-tl-dot" aria-hidden="true" />
                        <p>{text}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA 띠 */}
      <section className="v4-cta" aria-labelledby="cta-title">
        <div className="v4-wrap v4-cta-inner">
          <div>
            <h2 id="cta-title">경호가 필요하신가요?</h2>
            <p>현장을 확인하고 견적을 안내해 드립니다. 주소: {company.address}</p>
          </div>
          <div className="v4-actions">
            <Link href="/quote" className="v4-btn v4-btn-solid">견적 문의하기</Link>
            <a href={company.phoneHref} className="v4-btn v4-btn-line">{company.phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}

const homeStyles = `
  [data-home-v4] {
    --v4-accent: #1f5bd6;
    --v4-navy: #0f1b3d;
    --v4-gray: #f3f5f9;
    --v4-text: #0f172a;
    --v4-muted: #475569;
    --v4-line: #e2e8f0;
    color: var(--v4-text);
    font-size: 1rem;
    line-height: 1.6;
  }
  [data-home-v4] h1,
  [data-home-v4] h2,
  [data-home-v4] h3,
  [data-home-v4] p,
  [data-home-v4] ul { margin: 0; }
  [data-home-v4] ul { padding: 0; list-style: none; }
  [data-home-v4] .v4-wrap { max-width: 1200px; margin-inline: auto; padding-inline: 24px; }

  [data-home-v4] .v4-hero { position: relative; min-height: 100vh; min-height: 100svh; display: flex; align-items: center; color: #ffffff; overflow: hidden; }
  [data-home-v4] .v4-scroll-cue { position: absolute; left: 50%; bottom: 32px; z-index: 1; display: grid; justify-items: center; gap: 10px; color: #ffffff; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.18em; text-decoration: none; transform: translateX(-50%); }
  [data-home-v4] .v4-scroll-arrow { width: 14px; height: 14px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(45deg); }
  @media (prefers-reduced-motion: no-preference) {
    [data-home-v4] .v4-scroll-arrow { animation: v4-scroll-bob 1.6s ease-in-out infinite; }
    [data-home-v4] .v4-hero-copy > * { animation: v4-rise 700ms ease-out both; }
    [data-home-v4] .v4-hero-copy > :nth-child(2) { animation-delay: 120ms; }
    [data-home-v4] .v4-hero-copy > :nth-child(3) { animation-delay: 240ms; }
    [data-home-v4] .v4-hero-copy > :nth-child(4) { animation-delay: 360ms; }
  }
  [data-home-v4] .v4-reveal {
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 700ms ease-out var(--v4-delay, 0ms), transform 700ms cubic-bezier(0.2, 0.7, 0.2, 1) var(--v4-delay, 0ms);
  }
  [data-home-v4] .v4-reveal.is-shown { opacity: 1; transform: none; }
  [data-home-v4] .v4-core > li > .v4-reveal,
  [data-home-v4] .v4-detail > li > .v4-reveal { height: 100%; }

  /* 제공 서비스: 면이 걷히며 나타나고, 아이콘은 회전하며 자리를 잡음 */
  /* clip-path는 자식에 건다. 감지 요소(래퍼)에 걸면 IntersectionObserver가 못 보기 때문 */
  [data-home-v4] .v4-reveal.v4-wipe { opacity: 1; transform: none; }
  [data-home-v4] .v4-reveal.v4-wipe > * {
    clip-path: inset(100% -20px -20px -20px);
    transition: clip-path 900ms cubic-bezier(0.7, 0, 0.2, 1) var(--v4-delay, 0ms);
  }
  [data-home-v4] .v4-reveal.v4-wipe.is-shown > * { clip-path: inset(-20px -20px -20px -20px); }
  [data-home-v4] .v4-wipe svg {
    transform: rotate(-120deg) scale(0.3);
    transition: transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1) calc(var(--v4-delay, 0ms) + 350ms);
  }
  [data-home-v4] .v4-wipe.is-shown svg { transform: none; }
  @media (prefers-reduced-motion: reduce) {
    [data-home-v4] .v4-reveal.v4-wipe > *,
    [data-home-v4] .v4-wipe svg { clip-path: none; transform: none; transition: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    [data-home-v4] .v4-reveal { opacity: 1; transform: none; transition: none; }
  }
  @keyframes v4-scroll-bob {
    0%, 100% { transform: translateY(0) rotate(45deg); opacity: 0.6; }
    50% { transform: translateY(6px) rotate(45deg); opacity: 1; }
  }
  @keyframes v4-rise {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: translateY(0); }
  }
  [data-home-v4] .v4-hero-media { position: absolute; inset: 0; }
  [data-home-v4] .v4-hero-media img { object-fit: cover; }
  [data-home-v4] .v4-hero-media::after { position: absolute; inset: 0; background: linear-gradient(90deg, rgb(15 27 61 / 0.9), rgb(15 27 61 / 0.45)); content: ""; }
  [data-home-v4] .v4-hero-copy { position: relative; z-index: 1; padding-block: 96px; }
  [data-home-v4] .v4-eyebrow { color: #9bbcff; font-size: 0.875rem; font-weight: 600; letter-spacing: 0.08em; margin-bottom: 12px; }
  [data-home-v4] .v4-hero h1 { font-size: clamp(2rem, 4.2vw, 3.25rem); font-weight: 700; line-height: 1.25; letter-spacing: -0.03em; word-break: keep-all; }
  [data-home-v4] .v4-lead { margin-top: 20px; max-width: 560px; color: #e2e8f0; word-break: keep-all; }

  [data-home-v4] .v4-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
  [data-home-v4] .v4-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 24px; border-radius: 4px; font-weight: 600; text-decoration: none; border: 1px solid transparent; }
  [data-home-v4] .v4-btn-solid { background: var(--v4-accent); color: #ffffff; }
  [data-home-v4] .v4-btn-solid:hover { background: #1849b0; }
  [data-home-v4] .v4-btn-line { border-color: currentColor; color: inherit; }
  [data-home-v4] .v4-btn-line:hover { background: rgb(255 255 255 / 0.12); }

  [data-home-v4] .v4-section { padding-block: clamp(3.5rem, 7vw, 5.5rem); }
  [data-home-v4] .v4-section-gray { background: var(--v4-gray); }
  [data-home-v4] .v4-heading { text-align: center; margin-bottom: 40px; }
  [data-home-v4] .v4-heading h2,
  [data-home-v4] .v4-trust h2 { font-size: clamp(1.6rem, 3vw, 2rem); font-weight: 700; letter-spacing: -0.02em; }
  [data-home-v4] .v4-heading p { margin-top: 12px; color: var(--v4-muted); word-break: keep-all; }
  [data-home-v4] .v4-heading::after { display: block; width: 56px; height: 3px; margin: 20px auto 0; background: var(--v4-accent); content: ""; }

  [data-home-v4] .v4-core { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
  [data-home-v4] .v4-core-card { position: relative; display: block; height: 100%; background: #ffffff; border: 1px solid var(--v4-line); border-radius: 6px; overflow: hidden; color: var(--v4-text); text-decoration: none; transition: box-shadow 200ms ease-out; }
  [data-home-v4] .v4-core-card:hover { box-shadow: 0 10px 28px rgb(15 27 61 / 0.12); }
  [data-home-v4] .v4-core-photo { position: relative; display: block; aspect-ratio: 16 / 11; }
  [data-home-v4] .v4-core-photo img { object-fit: cover; }
  [data-home-v4] .v4-core-no { position: relative; display: grid; place-items: center; width: 44px; height: 44px; margin: -22px 0 0 24px; border-radius: 50%; background: var(--v4-accent); color: #ffffff; font-weight: 700; }
  [data-home-v4] .v4-core-title { display: block; padding: 14px 24px 0; font-size: 1.125rem; font-weight: 700; }
  [data-home-v4] .v4-core-desc { display: block; padding: 8px 24px 28px; color: var(--v4-muted); font-size: 0.9375rem; word-break: keep-all; }

  [data-home-v4] .v4-detail { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
  [data-home-v4] .v4-detail-card { display: grid; justify-items: start; gap: 10px; height: 100%; padding: 28px 24px; background: #ffffff; border-radius: 6px; box-shadow: 0 1px 3px rgb(15 27 61 / 0.08); color: var(--v4-text); text-decoration: none; transition: box-shadow 200ms ease-out, transform 200ms ease-out; }
  [data-home-v4] .v4-detail-card:hover { box-shadow: 0 12px 28px rgb(15 27 61 / 0.12); transform: translateY(-2px); }
  [data-home-v4] .v4-detail-card svg { width: 40px; height: 40px; fill: none; stroke: var(--v4-accent); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
  [data-home-v4] .v4-detail-title { font-size: 1.125rem; font-weight: 700; }
  [data-home-v4] .v4-detail-desc { color: var(--v4-muted); font-size: 0.9375rem; word-break: keep-all; }
  [data-home-v4] .v4-detail-more { margin-top: auto; color: var(--v4-accent); font-size: 0.9375rem; font-weight: 600; }

  /* 회사 연혁 타임라인: 세로선이 위에서 아래로 그려지고, 항목이 순서대로 나타남 */
  [data-home-v4] .v4-history { max-width: 860px; }
  [data-home-v4] .v4-license { margin-top: 12px; color: var(--v4-muted); font-size: 0.9375rem; }
  [data-home-v4] .v4-timeline-wrap { position: relative; }
  [data-home-v4] .v4-timeline-line {
    position: absolute;
    top: 14px;
    bottom: 14px;
    left: calc(160px + 14px - 1px);
    width: 2px;
    background: var(--v4-accent);
    transform: scaleY(0);
    transform-origin: top;
  }
  [data-home-v4] .v4-timeline { position: relative; padding: 0; margin: 0; list-style: none; }
  [data-home-v4] .v4-timeline li + li { margin-top: 4px; }
  [data-home-v4] .v4-tl-row {
    display: grid;
    grid-template-columns: 160px 28px minmax(0, 1fr);
    align-items: start;
    padding-block: 14px;
  }
  [data-home-v4] .v4-tl-row time { color: var(--v4-accent); font-weight: 700; font-size: 0.9375rem; }
  [data-home-v4] .v4-tl-row p { font-size: 1rem; word-break: keep-all; }
  [data-home-v4] .v4-tl-dot {
    justify-self: center;
    width: 12px;
    height: 12px;
    margin-top: 6px;
    border-radius: 50%;
    background: #ffffff;
    border: 3px solid var(--v4-accent);
    box-sizing: border-box;
  }
  @media (prefers-reduced-motion: no-preference) {
    [data-home-v4] .v4-draw .v4-timeline-line { transition: transform 1800ms cubic-bezier(0.6, 0, 0.2, 1); }
    [data-home-v4] .v4-draw.is-shown .v4-timeline-line { transform: scaleY(1); }
    [data-home-v4] .v4-tl-dot { transform: scale(0.2); transition: transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1) var(--v4-delay, 0ms); }
    [data-home-v4] .v4-reveal.is-shown .v4-tl-dot { transform: scale(1); }
  }
  @media (prefers-reduced-motion: reduce) {
    [data-home-v4] .v4-timeline-line { transform: scaleY(1); }
  }
  @media (max-width: 720px) {
    [data-home-v4] .v4-tl-row { grid-template-columns: 96px 22px minmax(0, 1fr); }
    [data-home-v4] .v4-timeline-line { left: calc(96px + 11px - 1px); }
  }

  /* 호버: 카드는 떠오르고 사진은 살짝 확대, 제공 서비스는 색이 채워짐 */
  @media (hover: hover) and (pointer: fine) {
    [data-home-v4] .v4-core-card { transition: box-shadow 250ms ease-out, transform 250ms ease-out; }
    [data-home-v4] .v4-core-card:hover { transform: translateY(-6px); box-shadow: 0 18px 36px rgb(15 27 61 / 0.16); }
    [data-home-v4] .v4-core-photo img { transition: transform 600ms ease-out; }
    [data-home-v4] .v4-core-card:hover .v4-core-photo img { transform: scale(1.06); }
    [data-home-v4] .v4-core-no { transition: background-color 250ms ease-out, transform 250ms ease-out; }
    [data-home-v4] .v4-core-card:hover .v4-core-no { background: #0f1b3d; transform: scale(1.1); }

    [data-home-v4] .v4-detail-card { transition: background-color 300ms ease-out, color 300ms ease-out, box-shadow 300ms ease-out, transform 300ms ease-out; }
    [data-home-v4] .v4-detail-card svg { transition: stroke 300ms ease-out, transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1); }
    [data-home-v4] .v4-detail-card:hover { background: var(--v4-accent); color: #ffffff; transform: translateY(-6px); box-shadow: 0 18px 36px rgb(31 91 214 / 0.28); }
    [data-home-v4] .v4-detail-card:hover svg { stroke: #ffffff; transform: rotate(-8deg) scale(1.08); }
    [data-home-v4] .v4-detail-card:hover .v4-detail-desc { color: rgb(255 255 255 / 0.88); }
    [data-home-v4] .v4-detail-card:hover .v4-detail-more { color: #ffffff; }
  }

  [data-home-v4] .v4-cta { background: var(--v4-navy); color: #ffffff; padding-block: clamp(2.75rem, 5vw, 3.75rem); }
  [data-home-v4] .v4-cta-inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px; }
  [data-home-v4] .v4-cta h2 { font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 700; }
  [data-home-v4] .v4-cta p { margin-top: 8px; color: #cbd5e1; word-break: keep-all; }
  [data-home-v4] .v4-cta .v4-btn-line { color: #ffffff; }

  @media (max-width: 960px) {
    [data-home-v4] .v4-detail { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 720px) {
    [data-home-v4] .v4-core,
    [data-home-v4] .v4-trust,
    [data-home-v4] .v4-detail { grid-template-columns: minmax(0, 1fr); }
  }
`;
