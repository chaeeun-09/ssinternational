import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import HomeMotion from "@/components/home/HomeMotion";
import { businessOverview, company, equipment, projectGroups, serviceFields, subcontractGroups } from "@/lib/publicContent";

export const metadata = { title: "사업 분야" };

// 배포 하위 경로(예: /ssinternational)를 이미지 경로 앞에 붙임. 로컬에서는 빈 문자열
const siteBase = process.env.NEXT_PUBLIC_SITE_BASE ?? "";
const src = (folder: string, file: string) => `${siteBase}/company/${folder}/${file}.jpg`;
const delay = (i: number) => ({ "--d": `${i * 90}ms` }) as CSSProperties;

const workCount = (id: string) => projectGroups.find((g) => g.id === id)?.names.length ?? 0;
const nowCleaning = (subcontractGroups.find((g) => g.title.startsWith("미화"))?.items ?? [])
  .filter(([state]) => state === "현재")
  .map(([, name]) => name.replace(/^광주 광산구 /, ""));

type Row = { label: string; items: readonly string[] };
type Biz = {
  id: string;
  no: string;
  title: string;
  desc: string;
  photo: { file: string; alt: string };
  tasks: readonly string[];
  rows: Row[];
  work?: { count: number; label: string };
  href: string;
};

// 네 가지 사업: 설명은 회사 소개 문구, 하는 일·장비·현장은 서비스 분야·장비·실적 자료에서 가져옴
const businesses: Biz[] = [
  {
    id: "security",
    no: "01",
    title: "경호·경비·보안",
    desc: businessOverview.security.description,
    photo: businessOverview.security.photo,
    tasks: ["현장 경호", "신변보호", "출입 통제", "CCTV 관제"],
    rows: [{ label: "보유 장비", items: equipment.security.map((e) => e.label) }],
    work: { count: workCount("security"), label: "재개발·경호 실적" },
    href: businessOverview.security.href,
  },
  {
    id: "facilities",
    no: "02",
    title: "건물종합관리",
    desc: businessOverview.facilities.description,
    photo: businessOverview.facilities.photo,
    tasks: ["예방점검", "시설물 자재 관리", "수명 연장 관리"],
    rows: [{ label: "맡는 건물", items: ["아파트", "오피스텔", "주상복합"] }],
    href: businessOverview.facilities.href,
  },
  {
    id: "cleaning",
    no: "03",
    title: "미화전문인력",
    desc: businessOverview.cleaning.description,
    photo: businessOverview.cleaning.photo,
    tasks: ["건물 청소", "병원 위생관리", "모델하우스 청소"],
    rows: [
      { label: "보유 장비", items: equipment.cleaning.map((e) => e.label) },
      { label: "지금 맡은 곳", items: nowCleaning },
    ],
    work: { count: workCount("cleaning"), label: "위생관리 실적" },
    href: businessOverview.cleaning.href,
  },
  {
    id: "parking",
    no: "04",
    title: "주차·차량통제",
    desc: businessOverview.parking.description,
    photo: businessOverview.parking.photo,
    tasks: ["교통통제", "주정차 관리", "교통정리", "행사 안전관리"],
    rows: [{ label: "맡는 현장", items: ["주차시설", "지역 축제", "행사장"] }],
    work: { count: workCount("events"), label: "행사 실적" },
    href: businessOverview.parking.href,
  },
];

// 서비스 분야 8곳 (사진은 작은 원형으로만 씀)
const fields = serviceFields.map((f) => ({
  title: f.title.replace(", ", "·"),
  desc: f.description.replace(/^\[|\]$/g, "").trim(),
  photo: f.photo,
}));

export default function ServicesPage() {
  return (
    <main className="dr sv">
      <style>{svStyles}</style>
      <HomeMotion />

      {/* 1. 머리 */}
      <section className="sv-hero" aria-labelledby="sv-title">
        <Image src={src("business", businessOverview.facilities.photo.file)} alt="" fill priority sizes="100vw" className="sv-hero-bg" />
        <div className="sv-hero-shade" />
        <div className="dr-wrap sv-hero-copy">
          <p className="sv-crumb">
            <Link href="/">HOME</Link> <span aria-hidden="true">/</span> 사업 분야
          </p>
          <h1 id="sv-title">사업 분야</h1>
          <p className="sv-hero-lead">경호부터 건물 관리, 미화, 주차까지 네 가지 사업을 직접 맡습니다.</p>
        </div>
      </section>

      {/* 2. 사업 바로가기 (스크롤해도 위에 붙어 있음) */}
      <nav className="sv-tabs" aria-label="사업 바로가기">
        <ul className="dr-wrap">
          {businesses.map((b) => (
            <li key={b.id}>
              <a href={`#${b.id}`}>
                <span>{b.no}</span>
                {b.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* 3. 사업별 소개: 사진과 글이 번갈아 놓임 */}
      {businesses.map((b, i) => (
        <section key={b.id} id={b.id} className={`sv-biz${i % 2 ? " sv-biz-flip" : ""}`} aria-labelledby={`${b.id}-title`}>
          <div className="dr-wrap sv-biz-inner">
            <div className="sv-biz-photo" data-reveal>
              <Link href={b.href} className="sv-biz-photo-in" aria-label={`${b.title} 자세히 보기`}>
                <Image src={src("business", b.photo.file)} alt={b.photo.alt} fill sizes="(max-width: 900px) 100vw, 46vw" />
                <span className="sv-biz-no" aria-hidden="true">{b.no}</span>
                <span className="sv-biz-go" aria-hidden="true">
                  자세히 보기 <span>→</span>
                </span>
              </Link>
            </div>
            <div className="sv-biz-body" data-reveal style={delay(1)}>
              <p className="sv-biz-kicker">BUSINESS {b.no}</p>
              <h2 id={`${b.id}-title`}>
                <Link href={b.href}>{b.title}</Link>
              </h2>
              <p className="sv-biz-desc">{b.desc}</p>
              <ul className="sv-tasks" aria-label="하는 일">
                {b.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <dl className="sv-rows">
                {b.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
              <Link href={b.href} className="sv-more">
                {b.title} 자세히 보기 <span aria-hidden="true">→</span>
              </Link>
              {b.work && (
                <Link href="/projects" className="sv-work">
                  <span>{b.work.label}</span>
                  <strong>
                    <span data-count={b.work.count}>{String(b.work.count).padStart(2, "0")}</span>곳
                  </strong>
                  <span className="sv-work-arrow" aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* 4. 일하는 곳 */}
      <section className="sv-fields" aria-labelledby="fields-title">
        <div className="dr-wrap">
          <header className="sv-head" data-reveal>
            <h2 id="fields-title">
              <span className="dr-light">이런 곳에</span>
              <br />
              인력을 보냅니다
            </h2>
          </header>
          <ul className="sv-field-list">
            {fields.map((f, i) => (
              <li key={f.title} data-reveal style={delay(i % 4)}>
                <span className="sv-field-photo">
                  <Image src={src("fields", f.photo.file)} alt="" fill sizes="88px" />
                </span>
                <span className="sv-field-text">
                  <strong>{f.title}</strong>
                  <span>{f.desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. 도급 현황 */}
      <section className="sv-contract" aria-labelledby="contract-title">
        <div className="dr-wrap sv-contract-inner">
          <header className="sv-head" data-reveal>
            <h2 id="contract-title">
              <span className="dr-light">직접 계약한</span>
              <br />
              도급 현황
            </h2>
            <p>보안과 미화를 맡고 있거나 맡았던 곳입니다.</p>
          </header>
          <div className="sv-contract-cols">
            {subcontractGroups.map((g, gi) => (
              <div key={g.title} className="sv-contract-col" data-reveal style={delay(gi)}>
                <h3>{g.title.split(" ")[0]}</h3>
                <ul>
                  {g.items.map(([state, name]) => (
                    <li key={`${state}-${name}`}>
                      <span className={`sv-state${state === "현재" ? " is-now" : ""}`}>{state}</span>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 문의 */}
      <section className="dr-contact" aria-labelledby="sv-contact-title">
        <div className="dr-wrap dr-contact-inner" data-reveal>
          <h2 id="sv-contact-title">
            <span className="dr-light">어떤 사업이 맞을지 모르겠다면</span>
            <br />
            현장 상황만 알려 주세요
          </h2>
          <div className="dr-actions">
            <Link href="/quote" className="dr-btn dr-btn-navy">견적 문의하기</Link>
            <a href={company.phoneHref} className="dr-btn dr-btn-line">{company.phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}

const svStyles = `
.sv { word-break: keep-all; color: #111; background: #fff; }
.dr-wrap { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
.dr-light { font-weight: 400; }
.dr-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.dr-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 24px; border-radius: 9999px; font-size: 15px; font-weight: 700; text-decoration: none; border: 1px solid transparent; transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease; }
.dr-btn-navy { background: #003594; color: #fff; }
.dr-btn-line { border-color: #c9ccd3; color: #111; }

/* 머리 */
.sv-hero { position: relative; min-height: clamp(320px, 46vh, 440px); display: flex; align-items: flex-end; color: #fff; overflow: hidden; }
.sv-hero-bg { object-fit: cover; animation: sv-zoom 2.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
.sv-hero-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(11, 35, 80, 0.55), rgba(11, 35, 80, 0.88)); }
.sv-hero-copy { position: relative; width: 100%; padding-bottom: clamp(40px, 7vh, 72px); }
.sv-hero-copy > * { animation: sv-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }
.sv-hero-copy > :nth-child(2) { animation-delay: 0.12s; }
.sv-hero-copy > :nth-child(3) { animation-delay: 0.24s; }
.sv-crumb { margin: 0 0 16px; font-size: 13px; letter-spacing: 0.04em; color: rgba(255, 255, 255, 0.65); }
.sv-crumb a { color: inherit; text-decoration: none; }
.sv-hero h1 { margin: 0; font-size: clamp(36px, 4.6vw, 60px); font-weight: 800; letter-spacing: -0.03em; line-height: 1.15; }
.sv-hero-lead { margin: 16px 0 0; font-size: clamp(16px, 1.4vw, 19px); color: rgba(255, 255, 255, 0.85); }
@keyframes sv-zoom { from { transform: scale(1.12); } to { transform: scale(1); } }
@keyframes sv-up { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

/* 바로가기 */
.sv-tabs { position: sticky; top: 0; z-index: 20; background: rgba(255, 255, 255, 0.96); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid #e3e3e3; }
.sv-tabs ul { display: grid; grid-template-columns: repeat(4, 1fr); list-style: none; margin: 0 auto; }
.sv-tabs a { position: relative; display: flex; align-items: center; justify-content: center; gap: 10px; height: 64px; font-size: 16px; font-weight: 700; color: #555; text-decoration: none; transition: color 0.25s ease; }
.sv-tabs a span { font-size: 12px; color: #9aa4b5; }
.sv-tabs a::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 3px; background: #0b2350; transform: scaleX(0); transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1); }

/* 사업별 소개 */
.sv-biz { padding: clamp(80px, 11vh, 120px) 0; scroll-margin-top: 64px; }
.sv-biz + .sv-biz { border-top: 1px solid #ececec; }
.sv-biz-inner { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(40px, 6vw, 88px); align-items: center; }
.sv-biz-flip .sv-biz-photo { order: 2; }
.sv-biz-photo { position: relative; aspect-ratio: 4 / 3; }
.sv-biz-photo-in { position: absolute; inset: 0; display: block; overflow: hidden; background: #0b2350; transition: clip-path 1.3s cubic-bezier(0.77, 0, 0.18, 1); }
.sv-biz-photo img { object-fit: cover; transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.sv-biz-no { position: absolute; left: 24px; bottom: 12px; font-size: clamp(64px, 7vw, 104px); font-weight: 800; line-height: 1; letter-spacing: -0.05em; color: #fff; text-shadow: 0 4px 24px rgba(0, 0, 0, 0.35); }
.sv-biz-kicker { margin: 0 0 12px; font-size: 13px; font-weight: 700; letter-spacing: 0.08em; color: #6f7f99; }
.sv-biz-go { position: absolute; top: 50%; left: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: 132px; height: 132px; border-radius: 50%; background: rgba(11, 35, 80, 0.88); color: #fff; font-size: 15px; font-weight: 700; opacity: 0; transform: translate(-50%, -50%) scale(0.6); transition: opacity 0.35s ease, transform 0.5s cubic-bezier(0.34, 1.4, 0.64, 1); pointer-events: none; }
.sv-biz-go span { font-size: 20px; }
.sv-biz-photo-in:focus-visible { outline: 3px solid #003594; outline-offset: 4px; }
.sv-biz-body h2 a { color: inherit; text-decoration: none; background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat; transition: background-size 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
.sv-biz-body h2 { margin: 0; font-size: clamp(28px, 3vw, 40px); font-weight: 800; letter-spacing: -0.02em; color: #0b2350; }
.sv-biz-desc { margin: 16px 0 28px; font-size: 17px; line-height: 1.7; color: #555; }
.sv-tasks { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0 0 28px; padding: 0; }
.sv-tasks li { padding: 9px 16px; border: 1px solid #d5dbe6; border-radius: 9999px; font-size: 14px; font-weight: 700; color: #0b2350; background: #f6f8fc; }
.sv-rows { display: grid; gap: 14px; margin: 0; padding: 22px 0 0; border-top: 1px solid #e3e3e3; }
.sv-rows > div { display: grid; grid-template-columns: 96px 1fr; gap: 16px; }
.sv-rows dt { font-size: 14px; font-weight: 700; color: #6f7f99; }
.sv-rows dd { margin: 0; font-size: 15px; line-height: 1.6; color: #333; }
/* 실적 바로가기: 밝은 바탕에 남색 숫자, 호버하면 남색으로 채워짐 */
.sv-work { position: relative; display: flex; align-items: center; gap: 16px; margin-top: 28px; padding: 18px 22px; border-left: 3px solid #0b2350; background: #f2f5fa; color: #0b2350; text-decoration: none; overflow: hidden; }
.sv-work::before { content: ""; position: absolute; inset: 0; background: #0b2350; transform: scaleX(0); transform-origin: left; transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1); }
.sv-work > * { position: relative; transition: color 0.3s ease, transform 0.3s ease, border-color 0.3s ease, background-color 0.3s ease; }
.sv-work > span:first-child { font-size: 15px; color: #6f7f99; }
.sv-work strong { font-size: 28px; font-weight: 800; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.sv-work-arrow { display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; margin-left: auto; border: 1px solid #c9d1df; border-radius: 50%; font-size: 15px; }

.sv-more { display: flex; align-items: center; justify-content: space-between; margin-top: 28px; padding: 18px 22px; border-left: 3px solid #0b2350; background: #f2f5fa; color: #0b2350; font-size: 16px; font-weight: 700; text-decoration: none; transition: background-color 0.3s ease, color 0.3s ease; }
.sv-more span { transition: transform 0.3s ease; }

/* 일하는 곳 */
.sv-fields { padding: clamp(80px, 11vh, 120px) 0; background: #f2f2f2; }
.sv-head { margin-bottom: 48px; }
.sv-head h2 { margin: 0; font-size: clamp(26px, 2.8vw, 36px); line-height: 1.35; font-weight: 800; letter-spacing: -0.02em; }
.sv-head p { margin: 14px 0 0; font-size: 16px; color: #666; }
.sv-field-list { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; list-style: none; margin: 0; padding: 0; }
.sv-field-list li { display: flex; align-items: center; gap: 16px; padding: 20px; background: #fff; transition: transform 0.35s ease, box-shadow 0.35s ease; }
.sv-field-photo { position: relative; flex: none; width: 64px; height: 64px; border-radius: 50%; overflow: hidden; background: #dfe3ea; }
.sv-field-photo img { object-fit: cover; }
.sv-field-text { display: flex; flex-direction: column; gap: 4px; }
.sv-field-text strong { font-size: 16px; color: #0b2350; }
.sv-field-text span { font-size: 13px; color: #777; }

/* 도급 현황 */
.sv-contract { padding: clamp(80px, 11vh, 120px) 0; }
.sv-contract-inner { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 48px; align-items: start; }
.sv-contract-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.sv-contract-col { border-top: 3px solid #0b2350; padding-top: 20px; }
.sv-contract-col h3 { margin: 0 0 12px; font-size: 18px; font-weight: 800; color: #0b2350; }
.sv-contract-col ul { list-style: none; margin: 0; padding: 0; }
.sv-contract-col li { display: flex; align-items: center; gap: 12px; padding: 14px 0; border-bottom: 1px solid #ececec; font-size: 15px; color: #333; }
.sv-state { flex: none; padding: 3px 9px; border-radius: 4px; font-size: 12px; font-weight: 700; background: #eceef2; color: #8a93a3; }
.sv-state.is-now { background: #0b2350; color: #fff; }

/* 문의 */
.dr-contact { background: #f2f2f2; padding: 110px 0 120px; }
.dr-contact-inner { display: flex; flex-direction: column; align-items: center; gap: 32px; text-align: center; }
.dr-contact h2 { margin: 0; font-size: clamp(26px, 2.8vw, 36px); line-height: 1.35; font-weight: 800; letter-spacing: -0.02em; }
.dr-contact .dr-actions { justify-content: center; }

/* 스크롤 등장 (HomeMotion이 is-armed / is-shown을 붙임) */
[data-reveal] { transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), clip-path 1.3s cubic-bezier(0.77, 0, 0.18, 1), filter 1.2s ease; transition-delay: var(--d, 0ms); }
[data-reveal].is-armed { opacity: 0; transform: translateY(36px); }
/* 사업 사진: 가로로 막이 걷히고 (뒤집힌 구간은 반대 방향) 사진은 크게 시작
   (바깥 상자를 잘라 버리면 화면 감지가 안 되므로 안쪽을 자름) */
.sv-biz-photo[data-reveal].is-armed { opacity: 1; transform: none; }
.sv-biz-photo .sv-biz-photo-in { clip-path: inset(0); }
.sv-biz-photo.is-armed .sv-biz-photo-in { clip-path: inset(0 100% 0 0); }
.sv-biz-flip .sv-biz-photo.is-armed .sv-biz-photo-in { clip-path: inset(0 0 0 100%); }
.sv-biz-photo.is-shown img { animation: sv-unzoom 1.8s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
@keyframes sv-unzoom { from { transform: scale(1.3); } to { transform: scale(1); } }
/* 글: 사진 반대편에서 밀려 들어옴 */
.sv-biz-body[data-reveal].is-armed { transform: translateX(48px); }
.sv-biz-flip .sv-biz-body[data-reveal].is-armed { transform: translateX(-48px); }
/* 일하는 곳: 작게 시작해 커짐 */
.sv-field-list > li[data-reveal].is-armed { transform: scale(0.85); }
/* 문의: 흐릿했다가 초점이 맞춰짐 */
.dr-contact-inner[data-reveal].is-armed { transform: scale(0.92); filter: blur(16px); }

@media (hover: hover) {
  .sv-tabs a:hover { color: #0b2350; }
  .sv-tabs a:hover::after { transform: scaleX(1); }
  .sv-biz-photo:hover img { transform: scale(1.05); }
  .sv-biz-photo:hover .sv-biz-go { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  .sv-biz-body h2 a:hover { background-size: 100% 2px; }
  .sv-more:hover { background: #0b2350; color: #fff; }
  .sv-more:hover span { transform: translateX(6px); }
  .sv-work:hover::before { transform: scaleX(1); }
  .sv-work:hover > * { color: #fff; }
  .sv-work:hover > span:first-child { color: rgba(255, 255, 255, 0.7); }
  .sv-work:hover .sv-work-arrow { border-color: #fff; background: #fff; color: #0b2350; transform: translateX(4px); }
  .sv-field-list li:hover { transform: translateY(-6px); box-shadow: 0 16px 32px rgba(11, 35, 80, 0.1); }
  .dr-btn-navy:hover { background: #002a78; }
  .dr-btn-line:hover { border-color: #0b2350; background: #0b2350; color: #fff; }
}

@media (prefers-reduced-motion: reduce) {
  .sv *, .sv *::before, .sv *::after { animation: none !important; transition: none !important; }
}

@media (max-width: 1000px) {
  .sv-field-list { grid-template-columns: repeat(2, 1fr); }
  .sv-contract-inner { grid-template-columns: 1fr; gap: 0; }
}
@media (max-width: 900px) {
  .sv-biz-inner { grid-template-columns: 1fr; gap: 32px; }
  .sv-biz-flip .sv-biz-photo { order: 0; }
  .sv-biz-flip .sv-biz-photo.is-armed .sv-biz-photo-in { clip-path: inset(0 100% 0 0); }
  .sv-biz-body[data-reveal].is-armed, .sv-biz-flip .sv-biz-body[data-reveal].is-armed { transform: translateY(36px); }
}
@media (max-width: 640px) {
  .sv-tabs ul { display: flex; overflow-x: auto; padding: 0; scrollbar-width: none; }
  .sv-tabs li { flex: none; }
  .sv-tabs a { height: 54px; padding: 0 18px; font-size: 15px; }
  .sv-biz { padding: 64px 0; scroll-margin-top: 54px; }
  .sv-rows > div { grid-template-columns: 1fr; gap: 4px; }
  .sv-field-list { grid-template-columns: 1fr; }
  .sv-contract-cols { grid-template-columns: 1fr; gap: 32px; }
  .sv-fields, .sv-contract { padding: 64px 0; }
  .dr-contact { padding: 72px 0 80px; }
  .dr-btn { flex: 1 1 100%; }
}
`;
