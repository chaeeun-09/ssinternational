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

// 5. 실적 목록 (대륜 실제 사례 자리)
const projectPicks = [
  { name: projectGroups[0].names[0], tag: "시설경비" },
  { name: projectGroups[0].names[2], tag: "재개발 총회" },
  { name: projectGroups[2].names[0], tag: "행사 안전관리" },
  { name: projectGroups[2].names[1], tag: "행사 안전관리" },
  { name: projectGroups[1].names[1], tag: "위생관리" },
];

// 7. 원형 카드 (대륜 상황별 원형 자리)
const situations = [
  { no: "01", q: "행사·축제 질서 유지가\n필요하신가요?", href: "/services/security" },
  { no: "02", q: "재개발 총회 보안이\n걱정되시나요?", href: "/services/security" },
  { no: "03", q: "병원 보안과 미화를\n함께 맡기실 건가요?", href: "/services/cleaning" },
];

// 8. 신뢰 카드 (대륜 3대 신뢰 원칙 자리)
const trust = [
  { roman: "I", title: "경찰청 허가", en: "Licensed", text: "광주경찰청 경비업 허가 제318호" },
  { roman: "II", title: "전문 인력", en: "Trained Staff", text: "특수부대 경력과 다년간 경력을 갖춘 인력" },
  { roman: "III", title: "장비 보유", en: "Own Equipment", text: equipment.security.slice(0, 4).map((e) => e.label).join(", ") + " 등" },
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

      {/* 5. 색 면: 왼쪽 제목, 오른쪽 실적 목록 카드 */}
      <section className="dr-split" aria-labelledby="project-title">
        <div className="dr-wrap dr-split-inner">
          <div className="dr-split-copy" data-reveal>
            <h2 id="project-title">
              <span className="dr-light">직접 맡아 온</span>
              <br />
              주요 실적
            </h2>
            <p>재개발 현장, 지역 축제, 병원과 문화시설까지 맡아 왔습니다.</p>
            <Link href="/projects" className="dr-btn dr-btn-white">실적 전체 보기</Link>
          </div>
          <ul className="dr-list">
            {projectPicks.map((p, i) => (
              <li key={p.name} data-reveal style={delay(i)}>
                <Link href="/projects" className="dr-list-card">
                  <span>
                    <span className="dr-list-tag">{p.tag}</span>
                    <span className="dr-list-name">{p.name}</span>
                  </span>
                  <span className="dr-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. 엇갈린 높이 카드: 연혁 */}
      <section className="dr-section" aria-labelledby="history-title">
        <div className="dr-wrap">
          <header className="dr-head dr-head-center" data-reveal>
            <h2 id="history-title">
              <span className="dr-light">2018년 창립 이후</span> 걸어온 길
            </h2>
          </header>
          <ul className="dr-stagger">
            {[...history].reverse().map((g, i) => (
              <li key={g.era} className={i % 2 === 1 ? "dr-stagger-card is-dark" : "dr-stagger-card"} data-reveal style={delay(i)}>
                <p className="dr-stagger-era">{g.era}</p>
                <ul>
                  {g.items.map(([date, text]) => (
                    <li key={`${date}-${text}`}>
                      <span>{date}</span>
                      {text}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. 어두운 사진 위 신뢰 카드 3장 */}
      <section className="dr-trust" aria-labelledby="trust-title">
        <Image src={src("fields", "196702098")} alt="" fill loading="eager" sizes="100vw" className="dr-trust-bg" />
        <div className="dr-trust-shade" />
        <div className="dr-wrap dr-trust-inner">
          <header className="dr-trust-head" data-reveal>
            <h2 id="trust-title">
              <span className="dr-light">허가와 인력, 장비까지</span>
              <br />
              믿고 맡길 수 있는 이유
            </h2>
          </header>
          <ul className="dr-trust-list">
            {trust.map((t, i) => (
              <li key={t.roman} className="dr-trust-card" data-reveal style={delay(i)}>
                <p className="dr-trust-bar">
                  <span>{t.en}</span>
                  <span className="dr-trust-roman">{t.roman}</span>
                </p>
                <h3>{t.title}</h3>
                <p className="dr-trust-text">{t.text}</p>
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
.dr { background: #fff; color: #111; }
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
.dr-head h2, .dr-band h2, .dr-split h2, .dr-contact h2 { margin: 0; font-size: clamp(26px, 2.8vw, 36px); line-height: 1.35; font-weight: 800; letter-spacing: -0.02em; }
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
.dr-step { transition: transform 0.35s ease; }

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

/* 5. 색 면 + 목록 카드 */
.dr-split { background: #0b2350; color: #fff; padding: 100px 0; }
.dr-split-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
.dr-split-copy p { margin: 16px 0 32px; font-size: 16px; color: rgba(255, 255, 255, 0.75); }
.dr-list { display: grid; gap: 12px; list-style: none; margin: 0; padding: 0; }
.dr-list-card { transition: background-color 0.25s ease, transform 0.25s ease; display: flex; align-items: center; justify-content: space-between; gap: 16px; background: #fff; color: #111; padding: 22px 24px; text-decoration: none; }
.dr-list-card > span:first-child { display: flex; flex-direction: column; gap: 6px; }
.dr-list-tag { font-size: 13px; color: #8e8e8e; }
.dr-list-name { font-size: 18px; font-weight: 700; }
.dr-arrow { transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease; flex: none; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 50%; background: #c9d3e3; color: #0b2350; font-size: 18px; transition: transform 0.2s ease; }

/* 6. 엇갈린 카드 */
.dr-stagger { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; align-items: start; list-style: none; margin: 0; padding: 0; }
.dr-stagger-card { transition: transform 0.3s ease; background: #ececec; padding: 32px 28px 40px; min-height: 260px; }
.dr-stagger-card.is-dark { background: #0b2350; color: #fff; margin-top: 64px; }
.dr-stagger-era { margin: 0 0 20px; font-size: 30px; font-weight: 800; letter-spacing: -0.02em; }
.dr-stagger-card ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.dr-stagger-card li { font-size: 15px; line-height: 1.5; }
.dr-stagger-card li span { display: block; font-size: 13px; color: #8e8e8e; }
.dr-stagger-card.is-dark li span { color: rgba(255, 255, 255, 0.6); }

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
.dr-trust { position: relative; padding: 110px 0; overflow: hidden; }
.dr-trust-bg { object-fit: cover; }
.dr-trust-shade { position: absolute; inset: 0; background: rgba(10, 14, 22, 0.78); }
.dr-trust-inner { position: relative; }
.dr-trust-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; list-style: none; margin: 0; padding: 0; }
.dr-trust-card { background: #fff; padding: 32px 32px 36px; transition: transform 0.3s ease; }
.dr-trust-bar { display: flex; justify-content: space-between; align-items: center; margin: 0 0 28px; background: #efefef; padding-left: 16px; font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: #6f7f99; }
.dr-trust-roman { transition: background-color 0.3s ease; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; background: #0b2350; color: #fff; font-family: Georgia, serif; font-size: 20px; }
.dr-trust-head { margin-bottom: 48px; color: #fff; }
.dr-trust-head h2 { margin: 0; font-size: clamp(26px, 2.8vw, 36px); line-height: 1.35; font-weight: 800; letter-spacing: -0.02em; }
.dr-trust-card h3 { margin: 0 0 20px; padding-bottom: 20px; border-bottom: 1px solid #ddd; font-size: 26px; font-weight: 800; color: #0b2350; }
.dr-trust-text { margin: 0; font-size: 15px; line-height: 1.6; color: #555; }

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

/* 스크롤: 화면에 들어올 때 아래에서 올라옴 (HomeMotion이 is-armed / is-shown을 붙임) */
[data-reveal] { transition: opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1); transition-delay: var(--d, 0ms); }
[data-reveal].is-armed { opacity: 0; transform: translateY(36px); }
.dr-circle[data-reveal].is-armed { transform: translateY(36px) scale(0.92); }

/* 사진 띠: 화면에 들어오면 사진이 천천히 가까워짐 */
.dr-band-bg { transform: scale(1.08); transition: transform 2.4s cubic-bezier(0.22, 1, 0.36, 1); }
.dr-band:has(.dr-band-copy.is-shown) .dr-band-bg, .dr-band:has(.dr-band-copy:not(.is-armed)) .dr-band-bg { transform: scale(1); }

/* ---- 호버 (마우스가 있는 기기만) ---- */
@media (hover: hover) {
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

  .dr-list-card:hover { background: #eef2f9; transform: translateX(6px); }
  .dr-list-card:hover .dr-arrow { transform: translateX(4px); background: #003594; color: #fff; }

  .dr-stagger-card:hover { transform: translateY(-8px); }

  .dr-circle a:hover { transform: scale(1.05); }
  .dr-circle a:hover .dr-circle-arrow { transform: rotate(45deg); background: #fff; color: #111; }

  .dr-trust-card:hover { transform: translateY(-8px); }
  .dr-trust-card:hover .dr-trust-roman { background: #003594; }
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
  .dr-split-inner { grid-template-columns: 1fr; }
  .dr-stagger, .dr-trust-list { grid-template-columns: 1fr; }
  .dr-stagger-card.is-dark { margin-top: 0; }
  .dr-circles { flex-direction: column; align-items: center; gap: 16px; }
  .dr-circle { margin: 0; }
  .dr-circle-2 { margin-top: 0; }
  .dr-hero-values { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .dr-section { padding: 72px 0; }
  .dr-hero { min-height: calc(100svh - 77px); }
  .dr-hero-copy { padding-top: 56px; padding-bottom: 48px; }
  .dr-steps, .dr-grid { grid-template-columns: 1fr; }
  .dr-step { aspect-ratio: 4 / 3; }
  .dr-steps li:first-child .dr-step { border-top-left-radius: 56px; }
  .dr-grid-card { min-height: 0; }
  .dr-circle { width: 240px; height: 240px; }
  .dr-circle-q { font-size: 17px; }
  .dr-btn { flex: 1 1 100%; }
}
`;
