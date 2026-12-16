import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import HomeMotion from "@/components/home/HomeMotion";
import { businessOverview, company, equipment, history, projectGroups, subcontractGroups } from "@/lib/publicContent";

export const metadata = { title: "건물종합관리" };

// 배포 하위 경로(예: /ssinternational)를 이미지 경로 앞에 붙임. 로컬에서는 빈 문자열
const siteBase = process.env.NEXT_PUBLIC_SITE_BASE ?? "";
const src = (folder: string, file: string) => `${siteBase}/company/${folder}/${file}.jpg`;
const delay = (i: number) => ({ "--d": `${i * 110}ms` }) as CSSProperties;

// 보안과 미화를 지금 함께 맡고 있는 곳 (도급 현황에서 두 쪽 모두 "현재"인 현장)
const nowSites = (title: string) =>
  (subcontractGroups.find((g) => g.title.startsWith(title))?.items ?? []).filter(([s]) => s === "현재").map(([, n]) => n);
const bothNow = nowSites("보안").filter((n) => nowSites("미화").includes(n));
const cleaningNow = nowSites("미화");
const associations = (history.find((g) => g.era === "2019")?.items ?? []).length;
const cleaningGear = equipment.cleaning.flatMap((e) => (e.photo ? [{ label: e.label, photo: e.photo }] : []));
const cleaningWorks = projectGroups.find((g) => g.id === "cleaning")?.names ?? [];

// 2. 이런 고민 → 해결 (사진·고민·해결)
const worries = [
  { photo: src("fields", "930552948"), q: "경비와 미화 업체를\n따로 관리하기 번거로워요", a: "한 회사가 경비와 미화 인력을 함께 배치합니다" },
  { photo: src("business", "1966896194"), q: "건물 청결 상태가\n들쭉날쭉해요", a: "고압세척기·광택기 등 전문 장비로 관리합니다" },
  { photo: src("business", "1263806159"), q: "주차장 운영이\n늘 혼잡해요", a: "주차시설 운영과 차량 통제 인력을 둡니다" },
  { photo: src("fields", "128985853"), q: "시설이 낡아 가는 게\n걱정돼요", a: "예방점검으로 시설물 수명을 늘립니다" },
];

// 3. 서비스 구성 (옆으로 펼쳐지는 사진 패널)
const parts = [
  { photo: src("fields", "139945233"), title: "시설 경비", desc: "출입 통제와 CCTV 관제로\n건물 안팎을 지킵니다" },
  { photo: src("business", "1966896194"), title: "미화", desc: "전문 장비를 갖춘 인력이\n근무 환경을 깨끗하게" },
  { photo: src("business", "1263806159"), title: "주차·차량 통제", desc: "주차시설 운영과\n차량 흐름 관리" },
  { photo: src("business", "967681953"), title: "시설 점검", desc: "예방점검과 시설물 자재 관리로\n수명 연장" },
];

// 5. 건물 유형별 활용 (실제 현장·실적 기준)
const uses = [
  {
    photo: src("fields", "128985853"),
    alt: "도로에 접한 고층 건물 두 동",
    title: "아파트·오피스텔·주상복합",
    desc: "출입 통제, 단지 미화, 주차 관리를 한 번에 맡깁니다.",
  },
  {
    photo: src("fields", "115749233"),
    alt: "병실에서 환자를 살피는 의료진",
    title: "병원·요양시설",
    desc: `${bothNow[0]?.replace(/^광주 광산구 /, "") ?? "종합병원"}에서 보안과 미화를 함께 맡고 있습니다.`,
  },
  {
    photo: src("fields", "196702098"),
    alt: "여러 층의 매장이 보이는 백화점 내부",
    title: "상업시설·모델하우스",
    desc: `세정아울렛과 모델하우스 등 ${cleaningWorks.length}곳의 위생관리를 맡았습니다.`,
  },
];

// 6. 자주 묻는 질문 (답은 회사 자료에 있는 사실만)
const faqs = [
  {
    q: "경비와 미화를 한 회사에 같이 맡길 수 있나요?",
    a: `네. 지금 ${bothNow.join(", ") || "병원 현장"}에서 보안과 미화를 함께 맡고 있습니다. 필요한 업무만 골라서 맡기셔도 됩니다.`,
  },
  {
    q: "경비업 허가를 받은 업체인가요?",
    a: `광주경찰청 경비업 허가(제318호)를 받은 경비업체이며, 한국 경비협회 등 ${associations}개 협회 회원사입니다.`,
  },
  {
    q: "어떤 건물을 맡을 수 있나요?",
    a: "아파트, 오피스텔, 주상복합 같은 주거 시설부터 병원, 상업시설, 모델하우스까지 맡아 왔습니다.",
  },
  {
    q: "견적은 어떻게 받나요?",
    a: `견적문의 페이지에 건물 규모와 필요한 업무를 남겨 주시거나, ${company.phone}로 전화 주시면 됩니다.`,
  },
];

export default function FacilityManagementPage() {
  return (
    <main className="dr fm">
      <style>{fmStyles}</style>
      <HomeMotion />

      {/* 1. 머리 */}
      <section className="fm-hero" aria-labelledby="fm-title">
        <Image src={src("business", businessOverview.facilities.photo.file)} alt="" fill priority sizes="100vw" className="fm-hero-bg" />
        <div className="fm-hero-shade" />
        <div className="dr-wrap fm-hero-copy">
          <p className="fm-crumb">
            <Link href="/">HOME</Link> <span aria-hidden="true">/</span> <Link href="/services">사업 분야</Link>{" "}
            <span aria-hidden="true">/</span> 건물종합관리
          </p>
          <h1 id="fm-title">건물종합관리</h1>
          <p className="fm-hero-lead">
            경비부터 미화, 주차, 시설 점검까지
            <br />
            건물 운영을 한 회사에 맡기세요
          </p>
        </div>
      </section>

      {/* 떠 있는 상담 바 */}
      <div className="fm-float" role="complementary" aria-label="빠른 상담">
        <span className="fm-float-label">전화상담</span>
        <a href={company.phoneHref} className="fm-float-phone">{company.phone}</a>
        <Link href="/quote" className="fm-float-btn">견적 문의</Link>
      </div>

      {/* 2. 소개 */}
      <section className="fm-intro" aria-labelledby="intro-title">
        <div className="dr-wrap">
          <header className="fm-head fm-head-center" data-reveal>
            <h2 id="intro-title">건물종합관리란?</h2>
            <p>
              경비, 미화, 주차, 시설 점검을 업체마다 따로 맡기지 않고,
              <br />
              한 회사가 건물 운영에 필요한 인력을 함께 배치하고 관리하는 서비스입니다.
            </p>
          </header>
          <ul className="fm-facts">
            <li data-reveal style={delay(0)}>
              <span>경찰청 경비업 허가</span>
              <strong>제318호</strong>
            </li>
            <li data-reveal style={delay(1)}>
              <span>위생관리 실적</span>
              <strong>{cleaningWorks.length}곳</strong>
            </li>
            <li data-reveal style={delay(2)}>
              <span>지금 미화를 맡은 곳</span>
              <strong>{cleaningNow.length}곳</strong>
            </li>
            <li data-reveal style={delay(3)}>
              <span>협회 회원사</span>
              <strong>{associations}개</strong>
            </li>
          </ul>
        </div>
      </section>

      {/* 3. 이런 고민 */}
      <section className="fm-worry" aria-labelledby="worry-title">
        <div className="dr-wrap">
          <header className="fm-head fm-head-center" data-reveal>
            <h2 id="worry-title">이런 고민, 건물종합관리로 해결하세요</h2>
          </header>
          <ul className="fm-worry-list">
            {worries.map((w, i) => (
              <li key={w.a} className="fm-worry-card" data-reveal style={delay(i)}>
                <span className="fm-worry-photo">
                  <Image src={w.photo} alt="" fill sizes="(max-width: 640px) 100vw, 25vw" />
                </span>
                <span className="fm-worry-text">
                  <strong>{w.q}</strong>
                  <span>{w.a}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. 서비스 구성 */}
      <section className="fm-parts" aria-labelledby="parts-title">
        <div className="dr-wrap">
          <header className="fm-head fm-head-center" data-reveal>
            <h2 id="parts-title">건물종합관리 서비스 구성</h2>
          </header>
          {/* 마우스를 올린 패널이 넓게 펼쳐지며 설명이 나옴 (아무것도 안 올렸을 땐 첫 패널이 펼쳐짐) */}
          <ul className="fm-acc">
            {parts.map((p, i) => (
              <li key={p.title} className="fm-acc-item" data-reveal style={delay(i)} tabIndex={0}>
                <div className="fm-acc-in">
                  <Image src={p.photo} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" />
                  <span className="fm-acc-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div className="fm-acc-copy">
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. 강점 */}
      <section className="fm-strength" aria-labelledby="strength-title">
        <div className="dr-wrap">
          <header className="fm-head fm-head-center" data-reveal>
            <h2 id="strength-title">에스에스인터내셔널이 다른 점</h2>
          </header>

          <article className="fm-band" data-reveal>
            <div className="fm-band-in">
              <Image src={src("fields", "139945233")} alt="기둥에 설치된 실외 CCTV 두 대" fill sizes="(max-width: 1200px) 100vw, 1152px" />
              <div className="fm-band-copy">
                <h3>
                  경비업 허가를 받은 회사가
                  <br />
                  직접 운영하는 시설 관리
                </h3>
                <p>광주경찰청 경비업 허가(제318호)를 받은 경비업체가 경비 인력을 직접 배치하고 관리합니다.</p>
              </div>
            </div>
          </article>

          <div className="fm-split">
            <article className="fm-split-card" data-reveal>
              <h3>
                보안과 미화를
                <br />
                한 현장에서 함께
              </h3>
              <p>업체가 하나라 연락 창구도 하나입니다. 지금 함께 맡고 있는 현장입니다.</p>
              <ul className="fm-sites">
                {subcontractGroups.flatMap((g) =>
                  g.items
                    .filter(([s]) => s === "현재")
                    .map(([, n]) => (
                      <li key={`${g.title}-${n}`}>
                        <span className="fm-tag">{g.title.split(" ")[0]}</span>
                        {n}
                      </li>
                    )),
                )}
              </ul>
            </article>
            <article className="fm-split-card fm-split-gear" data-reveal style={delay(1)}>
              <h3>
                미화 장비를
                <br />
                직접 보유
              </h3>
              <p>바닥 세척부터 광택까지 필요한 장비를 가지고 현장에 갑니다.</p>
              <ul className="fm-gear">
                {cleaningGear.map((g) => (
                  <li key={g.label}>
                    <span className="fm-gear-photo">
                      <Image src={src("equipment", g.photo.file)} alt={g.photo.alt} fill sizes="120px" />
                    </span>
                    {g.label}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 6. 활용 */}
      <section className="fm-uses" aria-labelledby="uses-title">
        <div className="dr-wrap">
          <header className="fm-head fm-head-center" data-reveal>
            <h2 id="uses-title">이런 건물에서 맡고 있어요</h2>
          </header>
          <ul className="fm-use-list">
            {uses.map((u, i) => (
              <li key={u.title} className="fm-use-card" data-reveal style={delay(i)}>
                <span className="fm-use-photo">
                  <Image src={u.photo} alt={u.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
                </span>
                <span className="fm-use-body">
                  <strong>{u.title}</strong>
                  <span>{u.desc}</span>
                  <Link href="/projects" className="fm-use-link">
                    실적 보기 <span aria-hidden="true">→</span>
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. 자주 묻는 질문 */}
      <section className="fm-faq" aria-labelledby="faq-title">
        <div className="dr-wrap fm-faq-inner">
          <header className="fm-head" data-reveal>
            <h2 id="faq-title">자주 묻는 질문</h2>
          </header>
          <div className="fm-faq-list" data-reveal style={delay(1)}>
            {faqs.map((f, i) => (
              <details key={f.q} className="fm-qa" open={i === 0}>
                <summary>
                  <span className="fm-q">Q</span>
                  {f.q}
                  <span className="fm-qa-icon" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. 문의 */}
      <section className="dr-contact" aria-labelledby="fm-contact-title">
        <div className="dr-wrap dr-contact-inner" data-reveal>
          <h2 id="fm-contact-title">
            <span className="dr-light">건물 규모와 필요한 업무를 알려 주시면</span>
            <br />
            맞는 인력 구성을 제안해 드립니다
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

const fmStyles = `
.fm { word-break: keep-all; color: #111; background: #fff; padding-bottom: 96px; }
.dr-wrap { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
.dr-light { font-weight: 400; }
.dr-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.dr-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 24px; border-radius: 9999px; font-size: 15px; font-weight: 700; text-decoration: none; border: 1px solid transparent; transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease; }
.dr-btn-navy { background: #003594; color: #fff; }
.dr-btn-line { border-color: #c9ccd3; color: #111; }

/* 머리 */
.fm-hero { position: relative; min-height: clamp(380px, 62vh, 560px); display: flex; align-items: center; color: #fff; overflow: hidden; }
.fm-hero-bg { object-fit: cover; animation: fm-zoom 2.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
.fm-hero-shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(11, 35, 80, 0.85) 0%, rgba(11, 35, 80, 0.45) 60%, rgba(11, 35, 80, 0.2) 100%); }
.fm-hero-copy { position: relative; width: 100%; }
.fm-hero-copy > * { animation: fm-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }
.fm-hero-copy > :nth-child(2) { animation-delay: 0.12s; }
.fm-hero-copy > :nth-child(3) { animation-delay: 0.24s; }
.fm-crumb { margin: 0 0 24px; font-size: 13px; letter-spacing: 0.04em; color: rgba(255, 255, 255, 0.7); }
.fm-crumb a { color: inherit; text-decoration: none; }
.fm-hero h1 { margin: 0; font-size: clamp(40px, 5vw, 64px); font-weight: 800; letter-spacing: -0.03em; line-height: 1.1; }
.fm-hero-lead { margin: 22px 0 0; font-size: clamp(18px, 1.8vw, 24px); line-height: 1.5; color: rgba(255, 255, 255, 0.9); }
@keyframes fm-zoom { from { transform: scale(1.12); } to { transform: scale(1); } }
@keyframes fm-up { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

/* 떠 있는 상담 바 */
.fm-float { position: fixed; left: 50%; bottom: 24px; z-index: 40; display: flex; align-items: center; gap: 16px; padding: 10px 10px 10px 26px; background: #fff; border-radius: 9999px; box-shadow: 0 12px 36px rgba(11, 35, 80, 0.18), 0 0 0 1px rgba(11, 35, 80, 0.06); transform: translateX(-50%); animation: fm-float-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.6s both; }
.fm-float-label { font-size: 14px; color: #666; }
.fm-float-phone { font-size: 19px; font-weight: 800; color: #0b2350; text-decoration: none; letter-spacing: -0.01em; }
.fm-float-btn { display: inline-flex; align-items: center; min-height: 44px; padding: 0 22px; border-radius: 9999px; background: #003594; color: #fff; font-size: 15px; font-weight: 700; text-decoration: none; transition: background-color 0.2s ease; }
@keyframes fm-float-in { from { opacity: 0; transform: translate(-50%, 24px); } to { opacity: 1; transform: translate(-50%, 0); } }

/* 공통 제목 */
.fm-head { margin-bottom: 56px; }
.fm-head-center { text-align: center; }
.fm-head h2 { margin: 0; font-size: clamp(28px, 3vw, 40px); line-height: 1.3; font-weight: 800; letter-spacing: -0.02em; }
.fm-head p { margin: 20px 0 0; font-size: clamp(16px, 1.3vw, 18px); line-height: 1.75; color: #555; }

/* 소개 */
.fm-intro { padding: clamp(90px, 12vh, 130px) 0; }
.fm-facts { display: grid; grid-template-columns: repeat(4, 1fr); list-style: none; margin: 0; padding: 0; border-top: 2px solid #0b2350; }
.fm-facts li { display: flex; flex-direction: column; gap: 10px; padding: 28px 24px; border-bottom: 1px solid #e3e3e3; }
.fm-facts li + li { border-left: 1px solid #e3e3e3; }
.fm-facts span { font-size: 14px; color: #6f7f99; font-weight: 700; }
.fm-facts strong { font-size: clamp(26px, 2.6vw, 34px); font-weight: 800; color: #0b2350; letter-spacing: -0.02em; }

/* 이런 고민 */
.fm-worry { padding: clamp(90px, 12vh, 130px) 0; background: #0b2350; color: #fff; }
.fm-worry-list { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; list-style: none; margin: 0; padding: 0; }
.fm-worry-card { display: flex; flex-direction: column; overflow: hidden; border-radius: 16px; background: #fff; color: #111; transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease; }
.fm-worry-photo { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #dfe3ea; }
.fm-worry-photo img { object-fit: cover; transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.fm-worry-text { display: flex; flex-direction: column; gap: 14px; padding: 26px 24px 30px; }
.fm-worry-text strong { font-size: 19px; line-height: 1.4; white-space: pre-line; }
.fm-worry-text span { font-size: 15px; line-height: 1.6; color: #003594; font-weight: 700; }
.fm-worry-text span::before { content: "→ "; }

/* 서비스 구성 */
.fm-parts { padding: clamp(90px, 12vh, 130px) 0; background: #eef2fa; }
.fm-acc { display: flex; gap: 12px; height: clamp(380px, 52vh, 480px); list-style: none; margin: 0; padding: 0; }
.fm-acc-item { position: relative; flex: 1 1 0; min-width: 0; outline: none; cursor: pointer; transition: flex-grow 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
.fm-acc-in { position: absolute; inset: 0; overflow: hidden; border-radius: 18px; background: #0b2350; color: #fff; }
.fm-acc-in img { object-fit: cover; transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), filter 0.7s ease; filter: grayscale(0.6) brightness(0.8); }
.fm-acc-in::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(11, 35, 80, 0.25) 0%, rgba(11, 35, 80, 0.92) 100%); transition: background 0.6s ease; }
.fm-acc-no { position: absolute; z-index: 1; top: 24px; left: 26px; font-size: 14px; font-weight: 800; letter-spacing: 0.08em; color: rgba(255, 255, 255, 0.7); }
.fm-acc-copy { position: absolute; z-index: 1; left: 26px; right: 26px; bottom: 28px; }
.fm-acc-copy h3 { margin: 0; font-size: clamp(19px, 1.7vw, 24px); font-weight: 800; letter-spacing: -0.02em; white-space: nowrap; }
.fm-acc-copy p { max-height: 0; margin: 0; overflow: hidden; font-size: 16px; line-height: 1.65; color: rgba(255, 255, 255, 0.85); white-space: pre-line; opacity: 0; transform: translateY(12px); transition: max-height 0.6s ease, margin 0.6s ease, opacity 0.4s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
/* 펼친 패널: 마우스·포커스를 받은 패널, 아무것도 안 올렸을 땐 첫 패널 */
.fm-acc-item:hover, .fm-acc-item:focus-within, .fm-acc:not(:hover):not(:focus-within) > .fm-acc-item:first-child { flex-grow: 2.6; }
.fm-acc-item:hover img, .fm-acc-item:focus-within img, .fm-acc:not(:hover):not(:focus-within) > .fm-acc-item:first-child img { filter: none; transform: scale(1.04); }
.fm-acc-item:hover .fm-acc-copy p, .fm-acc-item:focus-within .fm-acc-copy p, .fm-acc:not(:hover):not(:focus-within) > .fm-acc-item:first-child .fm-acc-copy p { max-height: 120px; margin-top: 12px; opacity: 1; transform: none; transition-delay: 0.15s; }
.fm-acc-item:focus-visible .fm-acc-in { box-shadow: 0 0 0 3px #fff, 0 0 0 6px #003594; }

/* 강점 */
.fm-strength { padding: clamp(90px, 12vh, 130px) 0; }
.fm-band { position: relative; aspect-ratio: 16 / 7; }
.fm-band-in { position: absolute; inset: 0; overflow: hidden; border-radius: 20px; background: #0b2350; }
.fm-band-in img { object-fit: cover; }
.fm-band-in::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(5, 15, 35, 0.15) 0%, rgba(5, 15, 35, 0.85) 62%); }
.fm-band-copy { position: absolute; z-index: 1; top: 50%; right: clamp(28px, 6vw, 88px); width: min(460px, 52%); color: #fff; transform: translateY(-50%); }
.fm-band-copy h3 { margin: 0; font-size: clamp(24px, 2.6vw, 34px); line-height: 1.35; font-weight: 800; letter-spacing: -0.02em; }
.fm-band-copy p { margin: 18px 0 0; font-size: 16px; line-height: 1.7; color: rgba(255, 255, 255, 0.85); }
.fm-split { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }
.fm-split-card { padding: clamp(32px, 4vw, 48px); border-radius: 20px; background: #f2f5fa; }
.fm-split-card h3 { margin: 0; font-size: clamp(22px, 2.2vw, 28px); line-height: 1.35; font-weight: 800; color: #0b2350; letter-spacing: -0.02em; }
.fm-split-card > p { margin: 14px 0 28px; font-size: 15px; line-height: 1.7; color: #555; }
.fm-sites { list-style: none; margin: 0; padding: 0; }
.fm-sites li { display: flex; align-items: center; gap: 12px; padding: 14px 0; border-top: 1px solid #dde3ee; font-size: 15px; color: #333; }
.fm-tag { flex: none; padding: 3px 10px; border-radius: 4px; background: #0b2350; color: #fff; font-size: 12px; font-weight: 700; }
.fm-gear { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; list-style: none; margin: 0; padding: 0; }
.fm-gear li { display: flex; flex-direction: column; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; color: #333; text-align: center; }
.fm-gear-photo { position: relative; width: 100%; aspect-ratio: 1; overflow: hidden; border-radius: 12px; background: #fff; }
.fm-gear-photo img { object-fit: cover; transition: transform 0.5s ease; }

/* 활용 */
.fm-uses { padding: clamp(90px, 12vh, 130px) 0; background: #f5f5f5; }
.fm-use-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; list-style: none; margin: 0; padding: 0; }
.fm-use-card { display: flex; flex-direction: column; overflow: hidden; border-radius: 16px; background: #fff; border: 1px solid #e6e6e6; transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease; }
.fm-use-photo { position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: #dfe3ea; }
.fm-use-photo img { object-fit: cover; transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.fm-use-body { display: flex; flex-direction: column; gap: 12px; flex: 1; padding: 28px 28px 30px; }
.fm-use-body strong { font-size: 20px; font-weight: 800; color: #111; }
.fm-use-body > span { font-size: 15px; line-height: 1.65; color: #666; }
.fm-use-link { display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: auto; min-height: 52px; border-radius: 10px; background: #111; color: #fff; font-size: 15px; font-weight: 700; text-decoration: none; transition: background-color 0.25s ease; }
.fm-use-link span { transition: transform 0.25s ease; }

/* 자주 묻는 질문 */
.fm-faq { padding: clamp(90px, 12vh, 130px) 0; }
.fm-faq-inner { display: grid; grid-template-columns: 0.7fr 1.3fr; gap: 48px; align-items: start; }
.fm-faq-list { border-top: 2px solid #0b2350; }
.fm-qa { border-bottom: 1px solid #e3e3e3; }
.fm-qa summary { position: relative; display: flex; align-items: center; gap: 16px; padding: 24px 48px 24px 4px; font-size: 17px; font-weight: 700; color: #111; cursor: pointer; list-style: none; }
.fm-qa summary::-webkit-details-marker { display: none; }
.fm-q { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 30px; border-radius: 50%; background: #eef2fa; color: #0b2350; font-size: 14px; font-weight: 800; }
.fm-qa-icon { position: absolute; right: 8px; top: 50%; width: 14px; height: 14px; transform: translateY(-50%); }
.fm-qa-icon::before, .fm-qa-icon::after { content: ""; position: absolute; left: 0; top: 6px; width: 14px; height: 2px; background: #0b2350; transition: transform 0.3s ease; }
.fm-qa-icon::after { transform: rotate(90deg); }
.fm-qa[open] .fm-qa-icon::after { transform: rotate(0deg); }
.fm-qa[open] .fm-q { background: #0b2350; color: #fff; }
.fm-qa p { margin: 0; padding: 0 4px 26px 50px; font-size: 15px; line-height: 1.75; color: #555; animation: fm-open 0.35s ease; }
@keyframes fm-open { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }

/* 문의 */
.dr-contact { background: #f2f2f2; padding: 110px 0 120px; }
.dr-contact-inner { display: flex; flex-direction: column; align-items: center; gap: 32px; text-align: center; }
.dr-contact h2 { margin: 0; font-size: clamp(26px, 2.8vw, 36px); line-height: 1.35; font-weight: 800; letter-spacing: -0.02em; }
.dr-contact .dr-actions { justify-content: center; }

/* 스크롤 등장 (HomeMotion이 is-armed / is-shown을 붙임) */
[data-reveal] { transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), filter 1.2s ease; transition-delay: var(--d, 0ms); }
[data-reveal].is-armed { opacity: 0; transform: translateY(40px); }
/* 사실 네 칸: 위쪽 남색 선과 함께 아래에서 */
.fm-facts > li[data-reveal].is-armed { transform: translateY(24px); }
/* 고민 카드: 뒤로 눕혀져 있다가 일어섬 */
.fm-worry-card[data-reveal] { transform-origin: 50% 100%; transition-duration: 1.1s; }
.fm-worry-card[data-reveal].is-armed { transform: perspective(1000px) rotateX(30deg) translateY(60px); }
/* 펼침 패널: 아래에서 위로 막이 걷히듯 차례로 (안쪽을 잘라 화면 감지는 유지) */
.fm-acc-item[data-reveal].is-armed { opacity: 1; transform: none; }
.fm-acc-item .fm-acc-in { clip-path: inset(0 round 18px); transition: clip-path 1.2s cubic-bezier(0.77, 0, 0.18, 1) calc(var(--d, 0ms) * 1.4); }
.fm-acc-item.is-armed .fm-acc-in { clip-path: inset(100% 0 0 0 round 18px); }
.fm-acc-item.is-shown .fm-acc-in img { animation: fm-unzoom 1.8s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--d, 0ms) * 1.4) backwards; }
/* 큰 사진 띠: 가운데서 양옆으로 열림 (안쪽을 잘라 화면 감지는 유지) */
.fm-band[data-reveal].is-armed { opacity: 1; transform: none; }
.fm-band .fm-band-in { clip-path: inset(0 round 20px); transition: clip-path 1.4s cubic-bezier(0.77, 0, 0.18, 1); }
.fm-band.is-armed .fm-band-in { clip-path: inset(0 50% 0 50% round 20px); }
.fm-band.is-shown .fm-band-in img { animation: fm-unzoom 2s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
.fm-band .fm-band-copy { transition: opacity 0.8s ease 0.7s, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.7s; }
.fm-band.is-armed .fm-band-copy { opacity: 0; transform: translate(30px, -50%); }
@keyframes fm-unzoom { from { transform: scale(1.25); } to { transform: scale(1); } }
/* 활용 카드: 옆에서 밀려 들어옴 */
.fm-use-card[data-reveal].is-armed { transform: translateX(60px); }
/* 문의: 흐릿했다가 초점이 맞춰짐 */
.dr-contact-inner[data-reveal].is-armed { transform: scale(0.92); filter: blur(16px); }

@media (hover: hover) {
  .fm-float-btn:hover { background: #002a78; }
  .fm-worry-card:hover { transform: translateY(-8px); box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3); }
  .fm-worry-card:hover .fm-worry-photo img { transform: scale(1.06); }
  .fm-gear li:hover .fm-gear-photo img { transform: scale(1.08); }
  .fm-use-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(11, 35, 80, 0.12); }
  .fm-use-card:hover .fm-use-photo img { transform: scale(1.06); }
  .fm-use-link:hover { background: #0b2350; }
  .fm-use-link:hover span { transform: translateX(4px); }
  .fm-qa summary:hover { color: #0b2350; }
  .dr-btn-navy:hover { background: #002a78; }
  .dr-btn-line:hover { border-color: #0b2350; background: #0b2350; color: #fff; }
}

@media (prefers-reduced-motion: reduce) {
  .fm *, .fm *::before, .fm *::after { animation: none !important; transition: none !important; }
}

@media (max-width: 1000px) {
  .fm-worry-list { grid-template-columns: repeat(2, 1fr); }
  .fm-facts { grid-template-columns: repeat(2, 1fr); }
  .fm-facts li:nth-child(3) { border-left: 0; }
  .fm-split, .fm-faq-inner { grid-template-columns: 1fr; }
  .fm-faq-inner { gap: 0; }
  .fm-use-list { grid-template-columns: 1fr; max-width: 560px; margin: 0 auto; }
  .fm-band { aspect-ratio: 4 / 3; }
  .fm-band-copy { width: auto; left: 28px; right: 28px; top: auto; bottom: 32px; transform: none; }
  .fm-band.is-armed .fm-band-copy { transform: translateY(20px); }
  .fm-band-in::after { background: linear-gradient(180deg, rgba(5, 15, 35, 0.1) 20%, rgba(5, 15, 35, 0.88) 100%); }
}
@media (max-width: 760px) {
  .fm-acc { flex-direction: column; height: auto; }
  .fm-acc-item, .fm-acc-item:hover, .fm-acc-item:focus-within, .fm-acc:not(:hover):not(:focus-within) > .fm-acc-item:first-child { flex: none; height: 240px; }
  .fm-acc-in img { filter: none; }
  .fm-acc-copy p { max-height: none; margin-top: 10px; opacity: 1; transform: none; }
}
@media (max-width: 640px) {
  .fm { padding-bottom: 72px; }
  .fm-head { margin-bottom: 36px; }
  .fm-head p br { display: none; }
  .fm-intro, .fm-worry, .fm-parts, .fm-strength, .fm-uses, .fm-faq { padding: 72px 0; }
  .fm-worry-list { grid-template-columns: 1fr; }
  .fm-acc-copy { left: 22px; right: 22px; bottom: 22px; }
  .fm-facts li { padding: 22px 16px; }
  .fm-band { aspect-ratio: 3 / 4; }
  .fm-gear { grid-template-columns: repeat(3, 1fr); }
  .fm-float { left: 12px; right: 12px; bottom: 12px; justify-content: space-between; gap: 10px; padding: 8px 8px 8px 18px; transform: none; animation-name: fm-float-in-m; }
  .fm-float-label { display: none; }
  .fm-float-phone { font-size: 17px; }
  @keyframes fm-float-in-m { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
  .dr-contact { padding: 72px 0 80px; }
  .dr-btn { flex: 1 1 100%; }
}
`;
