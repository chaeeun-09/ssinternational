import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import HomeMotion from "@/components/home/HomeMotion";
import { businessOverview, company, companyValues, equipment, history, projectGroups, serviceFields } from "@/lib/publicContent";

export const metadata = { title: "경호·경비 전문기업" };

// 배포 하위 경로(예: /ssinternational)를 이미지 경로 앞에 붙임. 로컬에서는 빈 문자열
const siteBase = process.env.NEXT_PUBLIC_SITE_BASE ?? "";
const src = (folder: string, file: string) => `${siteBase}/company/${folder}/${file}.jpg`;
// 나타나는 순서를 늦추는 값 (카드가 차례로 올라옴)
const delay = (i: number) => ({ "--d": `${i * 90}ms` }) as CSSProperties;

// 2. 사업 카드 (대륜 STEP 카드 자리)
const businesses = [
  { no: "01", title: "경호·경비·보안", desc: "현장 경호, 신변보호, 출입 통제", href: "/services/security", photo: src("business", businessOverview.security.photo.file), alt: businessOverview.security.photo.alt },
  { no: "02", title: "건물종합관리", desc: "예방점검과 시설물 관리", href: "/services", photo: src("business", businessOverview.facilities.photo.file), alt: businessOverview.facilities.photo.alt },
  { no: "03", title: "미화전문인력", desc: "근무환경 청결 관리", href: "/services/cleaning", photo: src("business", businessOverview.cleaning.photo.file), alt: businessOverview.cleaning.photo.alt },
  { no: "04", title: "주차·차량통제", desc: "주차시설 운영과 차량 통제", href: "/services", photo: src("business", businessOverview.parking.photo.file), alt: businessOverview.parking.photo.alt },
];

// 4. 서비스 분야 8개 (대륜 업무 격자 자리)
const fields = serviceFields.map((f, i) => ({
  no: String(i + 1).padStart(2, "0"),
  title: f.title.replace(", ", "·"),
  desc: f.description.replace(/^\[|\]$/g, "").trim(),
}));

// 주요 실적: 분야별 묶음 (숫자는 실적 목록에서 센 값)
const workTitles: Record<string, string> = { security: "재개발·경호", cleaning: "위생관리", events: "행사 안전관리" };
const works = projectGroups.map((g) => ({
  id: g.id,
  title: workTitles[g.id] ?? g.label.replace(/^\[|\]$/g, ""),
  count: g.names.length,
  shown: g.names.slice(0, 3),
  more: g.names.length - 3,
}));
// 흐르는 띠에 쓰는 전체 현장 이름
const workNames = projectGroups.flatMap((g) => [...g.names]);

// 7. 원형 카드 (대륜 상황별 원형 자리)
const situations = [
  { no: "01", q: "행사·축제 질서 유지가\n필요하신가요?", href: "/services/security" },
  { no: "02", q: "재개발 총회 보안이\n걱정되시나요?", href: "/services/security" },
  { no: "03", q: "병원 보안과 미화를\n함께 맡기실 건가요?", href: "/services/cleaning" },
];

// 2019년에 가입한 협회 수 (회사 연혁에서 가져옴). 전체 연혁은 회사소개 > 연혁 페이지에 있음
const associationCount = (history.find((g) => g.era === "2019")?.items ?? []).length;

// 신뢰 근거 네 칸: 모두 같은 틀
const trust = [
  { label: "경찰청 허가", value: "제318호", note: "광주경찰청 경비업 허가" },
  { label: "전문 인력", value: "특수부대 출신", note: "다년간 현장 경력을 갖춘 인력" },
  { label: "보유 장비", value: "차량·무전기", note: equipment.security.slice(0, 4).map((e) => e.label).join(", ") },
  { label: "협회 회원사", value: `${associationCount}개 협회`, note: "경비·민간경호·건물위생관리" },
];

export default function Home() {
  return (
    <main className="dr">
      <style>{drStyles}</style>
      <HomeMotion />

      {/* 1. 첫 화면: 사진 전체 + 아래 가치 4칸 */}
      <section className="dr-hero" aria-labelledby="home-title">
        <Image src={src("fields", "139945233")} alt="" fill priority sizes="100vw" className="dr-hero-bg" />
        <div className="dr-hero-shade" />
        <div className="dr-wrap dr-hero-copy dr-intro">
          <h1 id="home-title">
            <span className="dr-light">사람과 시설을 지키는</span>
            <br />
            경호·경비 전문기업
          </h1>
          <p>광주·전남의 행사장, 병원, 재개발 현장을 맡아 왔습니다.</p>
          <div className="dr-actions">
            <Link href="/quote" className="dr-btn dr-btn-navy">견적·상담 문의</Link>
            <a href={company.phoneHref} className="dr-btn dr-btn-ghost">{company.phone}</a>
          </div>
        </div>
        <ul className="dr-wrap dr-hero-values dr-intro-late" aria-label="핵심 가치">
          {companyValues.map(([title, desc]) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{desc}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 상황별 상담: 첫 화면 바로 아래에서 자기 상황을 고르게 함 */}
      <section className="dr-section dr-section-gray" aria-labelledby="situ-title">
        <div className="dr-wrap">
          <header className="dr-head" data-reveal>
            <h2 id="situ-title">
              <span className="dr-light">이런 고민이 있다면</span>
              <br />
              먼저 상담하세요
            </h2>
          </header>
          <ul className="dr-circles">
            {situations.map((s, i) => (
              <li key={s.no} className={`dr-circle dr-circle-${i + 1}`} data-reveal style={delay(i)}>
                <Link href={s.href}>
                  <span className="dr-circle-no">{s.no}</span>
                  <span className="dr-circle-q">{s.q}</span>
                  <span className="dr-circle-arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. 가운데 제목 + 세로 사진 카드 한 줄 */}
      <section className="dr-section" aria-labelledby="biz-title">
        <div className="dr-wrap">
          <header className="dr-head dr-head-center" data-reveal>
            <h2 id="biz-title">
              <span className="dr-light">한 곳에서 맡는</span> 네 가지 사업
            </h2>
            <p>경호부터 건물 관리, 미화, 주차까지 현장에 필요한 인력을 보냅니다.</p>
          </header>
          <ul className="dr-steps">
            {businesses.map((b, i) => (
              <li key={b.no} data-reveal style={delay(i)}>
                <Link href={b.href} className="dr-step">
                  <Image src={b.photo} alt={b.alt} fill loading="eager" sizes="(max-width: 640px) 100vw, 25vw" />
                  <span className="dr-step-shade" />
                  <span className="dr-step-top">
                    <span className="dr-step-no">{b.no}</span>
                    <span className="dr-step-title">{b.title}</span>
                  </span>
                  <span className="dr-step-desc">
                    {b.desc}
                    <span className="dr-step-more" aria-hidden="true">자세히 보기 →</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. 사진 띠 위 구간 소개 */}
      <section className="dr-band" aria-labelledby="field-title">
        <Image src={src("business", businessOverview.facilities.photo.file)} alt="" fill loading="eager" sizes="100vw" className="dr-band-bg" />
        <div className="dr-band-shade" />
        <div className="dr-wrap dr-band-copy" data-reveal>
          <h2 id="field-title">
            <span className="dr-light">이런 현장에</span>
            <br />
            인력을 배치합니다
          </h2>
          <p>병원부터 행사장, 관공서까지 여덟 가지 분야를 맡습니다.</p>
        </div>
      </section>

      {/* 4. 왼쪽 제목 칸 + 테두리 카드 격자 */}
      <section className="dr-section dr-section-tight" aria-label="서비스 분야">
        <div className="dr-wrap">
          <ul className="dr-grid">
            <li className="dr-grid-label" data-reveal>
              <strong>서비스 분야</strong>
              <span>SS INTERNATIONAL</span>
            </li>
            {fields.map((f, i) => (
              <li key={f.title} data-reveal style={delay(i % 3)}>
                <Link href="/services" className="dr-grid-card">
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <span className="dr-grid-no">{f.no}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 주요 실적: 분야별 큰 숫자 카드 + 전체 현장 이름이 흐르는 띠 */}
      <section className="dr-works" aria-labelledby="project-title">
        <div className="dr-wrap">
          <header className="dr-works-head" data-reveal>
            <h2 id="project-title">
              <span className="dr-light">직접 맡아 온</span>
              <br />
              주요 실적
            </h2>
            <Link href="/projects" className="dr-works-all">
              실적 전체 보기 <span aria-hidden="true">→</span>
            </Link>
          </header>
          <ul className="dr-works-list">
            {works.map((w, i) => (
              <li key={w.id} data-reveal style={delay(i)}>
                <Link href="/projects" className="dr-work">
                  <span className="dr-work-top">
                    <span className="dr-work-title">{w.title}</span>
                    <span className="dr-work-arrow" aria-hidden="true">↗</span>
                  </span>
                  <span className="dr-work-count">
                    <span data-count={w.count}>{String(w.count).padStart(2, "0")}</span>
                    <small>곳</small>
                  </span>
                  <span className="dr-work-names">
                    {w.shown.map((n) => (
                      <span key={n}>{n}</span>
                    ))}
                    {w.more > 0 && <span className="dr-work-more">외 {w.more}곳</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="dr-marquee" aria-hidden="true">
          <div className="dr-marquee-track">
            {[0, 1].map((copy) => (
              <span key={copy} className="dr-marquee-row">
                {workNames.map((n) => (
                  <span key={`${copy}-${n}`}>{n}</span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 신뢰: 왼쪽 제목, 오른쪽 근거 카드 2×2 */}
      <section className="dr-trust" aria-labelledby="trust-title">
        <div className="dr-wrap dr-trust-inner">
          <header className="dr-trust-head" data-reveal>
            <h2 id="trust-title">
              <span className="dr-light">허가부터 협회까지</span>
              <br />
              믿고 맡길 수 있는 이유
            </h2>
            <p>말이 아니라 허가증, 장비, 회원 자격으로 보여 드립니다.</p>
          </header>
          <ul className="dr-trust-list">
            {trust.map((t, i) => (
              <li key={t.label} className="dr-trust-card" data-reveal style={delay(i)}>
                <p className="dr-trust-label">{t.label}</p>
                <p className="dr-trust-big">{t.value}</p>
                <p className="dr-trust-text">{t.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 문의 */}
      <section className="dr-contact" aria-labelledby="contact-title">
        <div className="dr-wrap dr-contact-inner" data-reveal>
          <h2 id="contact-title">
            <span className="dr-light">현장 상황을 알려 주시면</span>
            <br />
            필요한 인력을 제안해 드립니다
          </h2>
          <div className="dr-actions">
            <Link href="/quote" className="dr-btn dr-btn-navy">견적·상담 문의</Link>
            <a href={company.phoneHref} className="dr-btn dr-btn-line">전화 {company.phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}

const drStyles = `
.dr { background: #fff; color: #111; word-break: keep-all; }
.dr-wrap { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
.dr-light { font-weight: 400; }
.dr-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.dr-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.dr-btn { transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease; display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 24px; border-radius: 9999px; font-size: 15px; font-weight: 700; text-decoration: none; border: 1px solid transparent; }
.dr-btn-navy { background: #003594; color: #fff; }
.dr-btn-ghost { border-color: rgba(255, 255, 255, 0.7); color: #fff; }
.dr-btn-white { background: #fff; color: #0b2350; }


/* 1. 첫 화면 */
/* 첫 화면은 화면 높이 전체. 데스크톱은 투명 헤더가 위에 겹침 */
.dr-hero { position: relative; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; justify-content: flex-end; color: #fff; overflow: hidden; }
.dr-hero-bg { object-fit: cover; }
.dr-hero-shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.45) 60%, rgba(0, 0, 0, 0.25) 100%); }
.dr-hero-copy { position: relative; width: 100%; padding-top: 120px; padding-bottom: 72px; }
.dr-hero h1 { margin: 0 0 16px; font-size: clamp(32px, 4.2vw, 50px); line-height: 1.25; font-weight: 800; letter-spacing: -0.02em; }
.dr-hero-copy p { margin: 0 0 28px; font-size: 17px; color: rgba(255, 255, 255, 0.8); }
.dr-hero-values { position: relative; width: 100%; display: grid; grid-template-columns: repeat(4, 1fr); list-style: none; margin: 0 auto; }
.dr-hero-values li { display: flex; flex-direction: column; gap: 4px; padding: 20px 16px 24px 0; border-top: 1px solid rgba(255, 255, 255, 0.25); }
.dr-hero-values strong { font-size: 15px; }
.dr-hero-values span { font-size: 13px; color: rgba(255, 255, 255, 0.65); }

/* 공통 구간 */
.dr-section { padding: 110px 0; }
.dr-section-tight { padding: 64px 0 110px; }
.dr-section-gray { background: #f2f2f2; }
.dr-head { margin-bottom: 48px; }
.dr-head h2, .dr-band h2, .dr-contact h2 { margin: 0; font-size: clamp(26px, 2.8vw, 36px); line-height: 1.35; font-weight: 800; letter-spacing: -0.02em; }
.dr-head p { margin: 14px 0 0; font-size: 16px; color: #8e8e8e; }
.dr-head-center { text-align: center; }

/* 2. 세로 사진 카드 */
.dr-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; list-style: none; margin: 0; padding: 0; }
.dr-step { position: relative; display: flex; flex-direction: column; justify-content: space-between; aspect-ratio: 3 / 4.4; padding: 28px 24px; overflow: hidden; color: #fff; text-decoration: none; background: #222; }
.dr-steps li:first-child .dr-step { border-top-left-radius: 90px; }
.dr-step img { object-fit: cover; transition: transform 0.4s ease; }
.dr-step-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.1) 45%, rgba(0, 0, 0, 0.7) 100%); }
.dr-step-top, .dr-step-desc { position: relative; }
.dr-step-top { display: flex; flex-direction: column; gap: 10px; }
.dr-step-no { font-size: 13px; font-weight: 700; letter-spacing: 0.04em; }
.dr-step-title { font-size: 22px; font-weight: 800; }
.dr-step-desc { display: flex; flex-direction: column; gap: 10px; font-size: 14px; color: rgba(255, 255, 255, 0.85); }
.dr-step-more { font-size: 13px; font-weight: 700; color: #fff; opacity: 0; transform: translateY(8px); transition: opacity 0.3s ease, transform 0.3s ease; }
.dr-step { transition: transform 0.35s ease, clip-path 1s cubic-bezier(0.77, 0, 0.18, 1) var(--d, 0ms); }

/* 3. 사진 띠 */
.dr-band { position: relative; min-height: 300px; display: flex; align-items: center; color: #fff; overflow: hidden; }
.dr-band-bg { object-fit: cover; }
.dr-band-shade { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.55); }
.dr-band-copy { position: relative; width: 100%; padding-top: 64px; padding-bottom: 64px; }
.dr-band-copy p { margin: 14px 0 0; font-size: 16px; color: rgba(255, 255, 255, 0.8); }

/* 4. 테두리 카드 격자 */
.dr-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; list-style: none; margin: 0; padding: 0; }
.dr-grid-label { display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 6px; text-align: center; }
.dr-grid-label strong { font-size: 22px; font-weight: 800; }
.dr-grid-label span { font-size: 20px; font-weight: 800; color: #d6d6d6; letter-spacing: 0.02em; }
.dr-grid li { display: flex; }
.dr-grid-card { position: relative; display: block; width: 100%; min-height: 190px; border: 1px solid #dcdcdc; padding: 28px 28px 72px; color: inherit; text-decoration: none; background: #fff; transition: border-color 0.25s ease, background-color 0.25s ease, transform 0.25s ease; }
.dr-grid-card h3 { margin: 0 0 10px; font-size: 20px; font-weight: 800; color: #0b2350; }
.dr-grid-card p { margin: 0; font-size: 15px; color: #555; }
.dr-grid-no { position: absolute; left: 28px; bottom: 0; display: flex; align-items: center; justify-content: center; width: 52px; height: 52px; transition: width 0.3s ease, background-color 0.25s ease; background: #0b2350; color: #fff; font-size: 14px; font-weight: 700; }
.dr-grid li:nth-child(3n) .dr-grid-no { background: #111; }
.dr-grid li:nth-child(3n + 1) .dr-grid-no { background: #6f7f99; }

/* 주요 실적 */
/* 노트북 한 화면(높이 768~900)에 구간 전체가 들어오도록 여백과 숫자를 화면 높이에 맞춤 */
.dr-works { background: #0b2350; color: #fff; padding: clamp(72px, 11vh, 110px) 0 0; overflow: hidden; }
.dr-works-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px 48px; margin-bottom: clamp(28px, 4.5vh, 48px); }
.dr-works-head h2 { margin: 0; font-size: clamp(28px, min(3.2vw, 5vh), 42px); line-height: 1.3; font-weight: 800; letter-spacing: -0.02em; }
/* 실적 전체 보기: 버튼 대신 제목 옆 밑줄 링크 */
.dr-works-all { display: inline-flex; align-items: center; gap: 12px; padding-bottom: 8px; border-bottom: 1px solid rgba(255, 255, 255, 0.28); font-size: 17px; font-weight: 700; color: rgba(255, 255, 255, 0.6); text-decoration: none; transition: color 0.3s ease, border-color 0.3s ease; }
.dr-works-all span { transition: transform 0.3s ease; }
.dr-works-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; list-style: none; margin: 0; padding: 0; }
.dr-works-list li { display: flex; }
.dr-work { display: flex; flex-direction: column; width: 100%; padding: clamp(22px, 3.4vh, 32px) clamp(22px, 2.2vw, 32px); border: 1px solid rgba(255, 255, 255, 0.18); background: rgba(255, 255, 255, 0.04); color: #fff; text-decoration: none; transition: background-color 0.35s ease, color 0.35s ease, border-color 0.35s ease, transform 0.35s ease; }
.dr-work-top { display: flex; justify-content: space-between; align-items: center; }
.dr-work-title { font-size: 18px; font-weight: 700; }
.dr-work-arrow { display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border: 1px solid currentColor; border-radius: 50%; font-size: 15px; opacity: 0.6; transition: transform 0.35s ease, opacity 0.35s ease, background-color 0.35s ease, color 0.35s ease; }
.dr-work-count { margin: clamp(16px, 3vh, 32px) 0 clamp(14px, 2.4vh, 24px); font-size: clamp(56px, min(6.4vw, 10vh), 96px); line-height: 0.9; font-weight: 800; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
.dr-work-count small { margin-left: 6px; font-size: 22px; font-weight: 700; letter-spacing: 0; }
.dr-work-names { display: flex; flex-direction: column; gap: 6px; padding-top: clamp(14px, 2.2vh, 20px); border-top: 1px solid rgba(255, 255, 255, 0.18); font-size: 15px; color: rgba(255, 255, 255, 0.78); transition: color 0.35s ease, border-color 0.35s ease; }
.dr-work-more { color: rgba(255, 255, 255, 0.5); font-size: 14px; }

/* 전체 현장 이름이 흐르는 띠 */
@keyframes dr-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.dr-marquee { margin-top: clamp(36px, 7vh, 72px); padding: clamp(16px, 2.6vh, 24px) 0; border-top: 1px solid rgba(255, 255, 255, 0.14); background: #081a3c; }
.dr-marquee-track { display: flex; width: max-content; animation: dr-marquee 60s linear infinite; }
.dr-marquee:hover .dr-marquee-track { animation-play-state: paused; }
.dr-marquee-row { display: flex; flex: none; }
.dr-marquee-row span { flex: none; padding: 0 28px; font-size: clamp(17px, 2.6vh, 22px); font-weight: 700; color: rgba(255, 255, 255, 0.4); white-space: nowrap; }
.dr-marquee-row span::after { content: "·"; margin-left: 56px; color: #3562f4; }


/* 7. 원형 카드 */
.dr-circles { position: relative; display: flex; align-items: flex-start; justify-content: center; list-style: none; margin: 0; padding: 0; }
.dr-circle { flex: none; width: 300px; height: 300px; border-radius: 50%; margin: 0 -10px; }
.dr-circle a { transition: transform 0.35s ease; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; width: 100%; height: 100%; border-radius: 50%; color: #fff; text-decoration: none; text-align: center; }
.dr-circle-1 a { background: #111; }
.dr-circle-2 { margin-top: 100px; }
.dr-circle-2 a { background: #6f7f99; }
.dr-circle-3 a { background: #0b2350; }
.dr-circle-no { font-size: 13px; }
.dr-circle-q { white-space: pre-line; font-size: 20px; font-weight: 700; line-height: 1.45; }
.dr-circle-arrow { transition: transform 0.3s ease, background-color 0.3s ease, color 0.3s ease; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; border: 1px solid rgba(255, 255, 255, 0.6); border-radius: 50%; font-size: 16px; transition: transform 0.2s ease; }

/* 8. 신뢰 카드 */
/* 신뢰: 밝은 면 위 2×2 근거 카드 */
.dr-trust { background: #f2f2f2; padding: 120px 0; }
.dr-trust-inner { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 56px; align-items: start; }
.dr-trust-head { position: sticky; top: 120px; }
.dr-trust-head h2 { margin: 0; font-size: clamp(28px, 3vw, 40px); line-height: 1.35; font-weight: 800; letter-spacing: -0.02em; }
.dr-trust-head p { margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #6b6b6b; }
.dr-trust-list { display: grid; grid-template-columns: repeat(2, 1fr); list-style: none; margin: 0; padding: 0; background: #fff; border: 1px solid #e3e3e3; }
.dr-trust-card { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 10px; padding: 40px 36px; }
/* 호버: 칸이 아래에서부터 남색으로 차오름 */
.dr-trust-card::before { content: ""; position: absolute; inset: 0; background: #0b2350; transform: scaleY(0); transform-origin: bottom; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
.dr-trust-card > * { position: relative; transition: color 0.35s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), clip-path 1.3s cubic-bezier(0.77, 0, 0.18, 1) calc(var(--d, 0ms) * 2); }
.dr-trust-card > :nth-child(2) { transition-delay: 0s, 0s, calc(var(--d, 0ms) * 2 + 200ms); }
.dr-trust-card > :nth-child(3) { transition-delay: 0s, 0s, calc(var(--d, 0ms) * 2 + 400ms); }
.dr-trust-card:nth-child(odd) { border-right: 1px solid #e3e3e3; }
.dr-trust-card:nth-child(-n + 2) { border-bottom: 1px solid #e3e3e3; }
.dr-trust-label { margin: 0 0 14px; font-size: 14px; font-weight: 700; color: #6f7f99; }
.dr-trust-big { margin: 0; font-size: clamp(26px, 2.4vw, 32px); line-height: 1.2; font-weight: 800; letter-spacing: -0.02em; color: #0b2350; }
.dr-trust-text { margin: 0; font-size: 15px; line-height: 1.6; color: #6b6b6b; }

/* 문의 */
/* 문의: 어두운 사진 구간과 남색 푸터 사이를 밝은 면으로 끊어 줌 */
.dr-contact { background: #fff; color: #111; padding: 110px 0 120px; }
.dr-contact-inner { display: flex; flex-direction: column; align-items: center; gap: 32px; text-align: center; }
.dr-contact .dr-actions { justify-content: center; }
.dr-btn-line { border-color: #c9ccd3; color: #111; }

/* ---- 모션 ---- */
/* 첫 화면: 사진이 천천히 다가오고, 문구가 차례로 올라옴 */
@keyframes dr-zoom { from { transform: scale(1.12); } to { transform: scale(1); } }
@keyframes dr-up { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
.dr-hero-bg { animation: dr-zoom 2.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
.dr-intro > * { animation: dr-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }
.dr-intro > :nth-child(2) { animation-delay: 0.15s; }
.dr-intro > :nth-child(3) { animation-delay: 0.3s; }
.dr-intro-late > li { animation: dr-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; }
.dr-intro-late > li:nth-child(1) { animation-delay: 0.5s; }
.dr-intro-late > li:nth-child(2) { animation-delay: 0.6s; }
.dr-intro-late > li:nth-child(3) { animation-delay: 0.7s; }
.dr-intro-late > li:nth-child(4) { animation-delay: 0.8s; }

/* 스크롤 등장 (HomeMotion이 is-armed / is-shown을 붙임)
   기본은 제목 등이 아래에서 올라오고, 구간마다 다른 방식으로 나타남 */
[data-reveal] { transition: opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), clip-path 1s cubic-bezier(0.77, 0, 0.18, 1), filter 0.9s ease; transition-delay: var(--d, 0ms); }
[data-reveal].is-armed { opacity: 0; transform: translateY(36px); }
/* 상담 원: 작게 시작해 살짝 튕기며 커짐 */
.dr-circle[data-reveal] { transition: opacity 0.7s ease, transform 1.2s cubic-bezier(0.34, 1.56, 0.64, 1); transition-delay: calc(var(--d, 0ms) * 2); }
.dr-circle[data-reveal].is-armed { transform: scale(0.3); }
/* 사업 사진 카드: 아래에서 위로 막이 걷히듯 드러남
   (li를 잘라 버리면 화면 감지가 안 되므로 안쪽 카드를 자름) */
.dr-steps > li[data-reveal].is-armed { opacity: 1; transform: none; }
.dr-steps > li[data-reveal] .dr-step { clip-path: inset(0); }
.dr-steps > li[data-reveal].is-armed .dr-step { clip-path: inset(100% 0 0 0); }
.dr-steps > li[data-reveal] .dr-step { transition: transform 0.35s ease, clip-path 1.4s cubic-bezier(0.77, 0, 0.18, 1) calc(var(--d, 0ms) * 1.6); }
/* 막이 걷히는 동안 사진은 크게 시작해 제자리로 (끝난 뒤 호버 확대는 그대로) */
.dr-steps > li.is-shown .dr-step img { animation: dr-unzoom 1.8s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--d, 0ms) * 1.6) backwards; }
@keyframes dr-unzoom { from { transform: scale(1.35); } to { transform: scale(1); } }
/* 서비스 분야 칸: 남색 띠가 왼쪽에서 덮었다가 오른쪽으로 빠지며 칸이 드러남 */
.dr-grid > li[data-reveal]:not(.dr-grid-label) { position: relative; }
.dr-grid > li[data-reveal].is-armed:not(.dr-grid-label) { opacity: 1; transform: none; }
.dr-grid > li[data-reveal].is-armed:not(.dr-grid-label) .dr-grid-card { opacity: 0; }
.dr-grid > li.is-shown:not(.dr-grid-label)::after { content: ""; position: absolute; inset: 0; z-index: 2; background: #0b2350; pointer-events: none; animation: dr-sweep 1.1s cubic-bezier(0.77, 0, 0.18, 1) calc(var(--d, 0ms) * 1.6) both; }
.dr-grid > li.is-shown:not(.dr-grid-label) .dr-grid-card { animation: dr-appear 0.01s linear calc(var(--d, 0ms) * 1.6 + 550ms) backwards; }
@keyframes dr-sweep {
  0% { transform: scaleX(0); transform-origin: left; }
  50% { transform: scaleX(1); transform-origin: left; }
  50.01% { transform: scaleX(1); transform-origin: right; }
  100% { transform: scaleX(0); transform-origin: right; }
}
@keyframes dr-appear { from { opacity: 0; } to { opacity: 1; } }
/* 실적 카드: 뒤로 눕혀져 있다가 일어섬 */
.dr-works-list > li[data-reveal] { transform-origin: 50% 100%; transition-duration: 1.1s; }
.dr-works-list > li[data-reveal].is-armed { transform: perspective(1000px) rotateX(35deg) translateY(60px); }
/* 신뢰 칸: 글자가 왼쪽에서 오른쪽으로 닦아내듯 한 줄씩 드러남 */
.dr-trust-card[data-reveal].is-armed { opacity: 1; transform: none; }
.dr-trust-card[data-reveal] > p { clip-path: inset(-10px -20px -10px -10px); }
.dr-trust-card[data-reveal].is-armed > p { clip-path: inset(-10px 100% -10px -10px); }
/* 문의: 흐릿했다가 초점이 맞춰짐 */
.dr-contact-inner[data-reveal] { transition-duration: 1.4s; }
.dr-contact-inner[data-reveal].is-armed { transform: scale(0.9); filter: blur(18px); }

/* 사진 띠: 화면에 들어오면 사진이 천천히 가까워짐 */
.dr-band-bg { transform: scale(1.08); transition: transform 2.4s cubic-bezier(0.22, 1, 0.36, 1); }
.dr-band:has(.dr-band-copy.is-shown) .dr-band-bg, .dr-band:has(.dr-band-copy:not(.is-armed)) .dr-band-bg { transform: scale(1); }

/* ---- 호버 (마우스가 있는 기기만) ---- */
@media (hover: hover) {
  .dr-works-all:hover { color: #fff; border-color: #fff; }
  .dr-works-all:hover span { transform: translateX(6px); }
  .dr-btn:hover { transform: translateY(-2px); }
  .dr-btn-navy:hover { background: #002a78; }
  .dr-btn-ghost:hover { background: #fff; color: #111; border-color: #fff; }
  .dr-btn-white:hover { background: #c9d3e3; }
  .dr-btn-line:hover { border-color: #0b2350; background: #0b2350; color: #fff; }

  .dr-step:hover { transform: translateY(-8px); }
  .dr-step:hover img { transform: scale(1.08); }
  .dr-step:hover .dr-step-more { opacity: 1; transform: none; }

  .dr-grid-card:hover { border-color: #0b2350; background: #f6f8fc; transform: translateY(-4px); }
  .dr-grid-card:hover .dr-grid-no { width: 88px; background: #003594; }

  .dr-work:hover { background: #fff; color: #0b2350; border-color: #fff; transform: translateY(-8px); }
  .dr-work:hover .dr-work-arrow { opacity: 1; transform: rotate(45deg); background: #0b2350; color: #fff; border-color: #0b2350; }
  .dr-work:hover .dr-work-names { color: #333; border-color: #dfe3ea; }
  .dr-work:hover .dr-work-more { color: #8e8e8e; }

  .dr-circle a:hover { transform: scale(1.05); }
  .dr-circle a:hover .dr-circle-arrow { transform: rotate(45deg); background: #fff; color: #111; }

  .dr-trust-card:hover::before { transform: scaleY(1); }
  .dr-trust-card:hover .dr-trust-label { color: rgba(255, 255, 255, 0.6); }
  .dr-trust-card:hover .dr-trust-big { color: #fff; transform: translateY(-4px); }
  .dr-trust-card:hover .dr-trust-text { color: rgba(255, 255, 255, 0.75); }
}

/* 키보드 포커스도 호버와 같은 표시 */
.dr a:focus-visible { outline: 2px solid #3562f4; outline-offset: 3px; }

/* 동작 줄이기 설정: 모든 움직임 끔 */
@media (prefers-reduced-motion: reduce) {
  .dr *, .dr *::before, .dr *::after { animation: none !important; transition: none !important; }
  .dr-band-bg { transform: none; }
}

@media (max-width: 1000px) {
  .dr-steps { grid-template-columns: repeat(2, 1fr); }
  .dr-grid { grid-template-columns: repeat(2, 1fr); }
  .dr-grid-label { grid-column: 1 / -1; padding: 8px 0 16px; }
  .dr-works-list { grid-template-columns: 1fr; }
  .dr-trust-inner { grid-template-columns: 1fr; gap: 40px; }
  .dr-trust-head { position: static; }
  .dr-circles { flex-direction: column; align-items: center; gap: 16px; }
  .dr-circle { margin: 0; }
  .dr-circle-2 { margin-top: 0; }
  .dr-hero-values { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .dr-section { padding: 72px 0; }
  .dr-hero { min-height: calc(100svh - 77px); }
  .dr-hero-copy { padding-top: 56px; padding-bottom: 48px; }
  .dr-steps, .dr-grid, .dr-trust-list { grid-template-columns: 1fr; }
  .dr-trust { padding: 80px 0; }
  .dr-trust-card { padding: 28px 24px; }
  .dr-trust-card:nth-child(odd) { border-right: 0; }
  .dr-trust-card:not(:last-child) { border-bottom: 1px solid #e3e3e3; }
  .dr-works { padding-top: 72px; }
  .dr-work { padding: 26px 24px 28px; }
  .dr-work-count { margin: 28px 0 20px; }
  .dr-marquee { margin-top: 56px; padding: 20px 0; }
  .dr-marquee-row span { padding: 0 18px; font-size: 17px; }
  .dr-marquee-row span::after { margin-left: 36px; }
  .dr-step { aspect-ratio: 4 / 3; }
  .dr-steps li:first-child .dr-step { border-top-left-radius: 56px; }
  .dr-grid-card { min-height: 0; }
  .dr-circle { width: 240px; height: 240px; }
  .dr-circle-q { font-size: 17px; }
  .dr-btn { flex: 1 1 100%; }
}
`;
