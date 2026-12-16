import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import HomeMotion from "@/components/home/HomeMotion";
import { company } from "@/lib/publicContent";

// 사업별 상세 페이지 공용 틀 (건물종합관리 페이지 구성: 머리 → 소개 → 이런 고민 → 서비스 구성 → 다른 점 → 문의)

// 배포 하위 경로(예: /ssinternational)를 이미지 경로 앞에 붙임. 로컬에서는 빈 문자열
const siteBase = process.env.NEXT_PUBLIC_SITE_BASE ?? "";
export const photoSrc = (folder: string, file: string) => `${siteBase}/company/${folder}/${file}.jpg`;
const delay = (i: number) => ({ "--d": `${i * 110}ms` }) as CSSProperties;

export type Photo = { folder: string; file: string; alt?: string };

export type DetailCard =
  | { kind: "sites"; title: string; text: string; sites: { tag: string; name: string; off?: boolean }[] }
  | { kind: "gear"; title: string; text: string; gear: { label: string; file: string; alt: string }[]; note?: string }
  | { kind: "list"; title: string; text: string; items: readonly string[] };

export type ServiceDetailProps = {
  id: string;
  title: string;
  hero: Photo;
  lead: string;
  intro: { title: string; text: string };
  facts: { label: string; value: string }[];
  worries: { title: string; items: { photo: Photo; q: string }[] };
  parts: { title: string; items: { photo: Photo; title: string; desc: string }[] };
  band: { photo: Photo; title: string; text: string };
  cards: DetailCard[];
  contact: [string, string];
  /** 페이지 분위기: base 남색(건물종합관리), dark 어두운(경호·경비), fresh 밝은 민트(청소·미화), signal 남색·노랑(주차·차량통제) */
  theme?: "base" | "dark" | "fresh" | "signal";
  /** 머리: full 사진 전체 배경, split 글과 사진을 좌우로 */
  heroStyle?: "full" | "split";
  /** 이런 고민: cards 사진 카드, list 번호 목록 */
  worryStyle?: "cards" | "list";
  /** 서비스 구성: accordion 펼침 패널, grid 2×2 타일, rows 좌우 번갈아, steps 순서 단계 */
  partsStyle?: "accordion" | "grid" | "rows" | "steps";
};

// 줄바꿈(\n)을 <br />로
const lines = (text: string) =>
  text.split("\n").map((line, i) => (
    <span key={line}>
      {i > 0 && <br />}
      {line}
    </span>
  ));

function Card({ card, index }: { card: DetailCard; index: number }) {
  return (
    <article className={`fm-split-card${card.kind === "gear" ? " fm-split-gear" : ""}`} data-reveal style={delay(index)}>
      <h3>{lines(card.title)}</h3>
      <p>{card.text}</p>
      {card.kind === "sites" && (
        <ul className="fm-sites">
          {card.sites.map((s) => (
            <li key={`${s.tag}-${s.name}`}>
              <span className={`fm-tag${s.off ? " fm-tag-off" : ""}`}>{s.tag}</span>
              {s.name}
            </li>
          ))}
        </ul>
      )}
      {card.kind === "list" && (
        <ul className="fm-sites fm-sites-plain">
          {card.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {card.kind === "gear" && (
        <>
          <ul className="fm-gear" style={{ "--cols": Math.max(card.gear.length, 4) } as CSSProperties}>
            {card.gear.map((g) => (
              <li key={g.label}>
                <span className="fm-gear-photo">
                  <Image src={photoSrc("equipment", g.file)} alt={g.alt} fill sizes="120px" />
                </span>
                {g.label}
              </li>
            ))}
          </ul>
          {card.note && <p className="fm-note">{card.note}</p>}
        </>
      )}
    </article>
  );
}

const no = (i: number) => String(i + 1).padStart(2, "0");

export default function ServiceDetail(p: ServiceDetailProps) {
  const theme = p.theme ?? "base";
  const heroStyle = p.heroStyle ?? "full";
  const worryStyle = p.worryStyle ?? "cards";
  const partsStyle = p.partsStyle ?? "accordion";
  return (
    <main className={`dr fm fm-theme-${theme}`}>
      <style>{detailStyles}</style>
      <HomeMotion />

      {/* 1. 머리 */}
      {heroStyle === "split" ? (
        <section className="fm-hero fm-hero-split" aria-labelledby={`${p.id}-title`}>
          <div className="dr-wrap fm-hero-grid">
            <div className="fm-hero-copy">
              <p className="fm-crumb">
                <Link href="/">HOME</Link> <span aria-hidden="true">/</span> <Link href="/services">사업 분야</Link>{" "}
                <span aria-hidden="true">/</span> {p.title}
              </p>
              <h1 id={`${p.id}-title`}>{p.title}</h1>
              <p className="fm-hero-lead">{lines(p.lead)}</p>
            </div>
            <div className="fm-hero-pic">
              <Image src={photoSrc(p.hero.folder, p.hero.file)} alt="" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </div>
        </section>
      ) : (
        <section className="fm-hero" aria-labelledby={`${p.id}-title`}>
          <Image src={photoSrc(p.hero.folder, p.hero.file)} alt="" fill priority sizes="100vw" className="fm-hero-bg" />
          <div className="fm-hero-shade" />
          <div className="dr-wrap fm-hero-copy">
            <p className="fm-crumb">
              <Link href="/">HOME</Link> <span aria-hidden="true">/</span> <Link href="/services">사업 분야</Link>{" "}
              <span aria-hidden="true">/</span> {p.title}
            </p>
            <h1 id={`${p.id}-title`}>{p.title}</h1>
            <p className="fm-hero-lead">{lines(p.lead)}</p>
          </div>
        </section>
      )}
      {theme === "signal" && <div className="fm-tape" aria-hidden="true" />}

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
            <h2 id="intro-title">{p.intro.title}</h2>
            <p>{lines(p.intro.text)}</p>
          </header>
          <ul className="fm-facts">
            {p.facts.map((f, i) => (
              <li key={f.label} data-reveal style={delay(i)}>
                <span>{f.label}</span>
                <strong>{f.value}</strong>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. 이런 고민 */}
      <section className="fm-worry" aria-labelledby="worry-title">
        <div className="dr-wrap">
          <header className="fm-head fm-head-center" data-reveal>
            <h2 id="worry-title">{p.worries.title}</h2>
          </header>
          {worryStyle === "list" ? (
            <ol className="fm-wlist">
              {p.worries.items.map((w, i) => (
                <li key={w.q} className="fm-wrow" data-reveal style={delay(i)}>
                  <span className="fm-wrow-no">{no(i)}</span>
                  <strong>{w.q.replace("\n", " ")}</strong>
                  <span className="fm-wrow-pic">
                    <Image src={photoSrc(w.photo.folder, w.photo.file)} alt="" fill sizes="180px" />
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <ul className="fm-worry-list">
              {p.worries.items.map((w, i) => (
                <li key={w.q} className="fm-worry-card" data-reveal style={delay(i)}>
                  <span className="fm-worry-photo">
                    <Image src={photoSrc(w.photo.folder, w.photo.file)} alt="" fill sizes="(max-width: 640px) 100vw, 25vw" />
                  </span>
                  <span className="fm-worry-text">
                    <strong>{w.q}</strong>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 4. 서비스 구성 (펼침 패널은 마우스를 올린 패널이 넓게 펼쳐지며 설명이 나옴, 아무것도 안 올렸을 땐 첫 패널) */}
      <section className="fm-parts" aria-labelledby="parts-title">
        <div className="dr-wrap">
          <header className="fm-head fm-head-center" data-reveal>
            <h2 id="parts-title">{p.parts.title}</h2>
          </header>
          {partsStyle === "accordion" && (
            <ul className="fm-acc">
              {p.parts.items.map((part, i) => (
                <li key={part.title} className="fm-acc-item" data-reveal style={delay(i)} tabIndex={0}>
                  <div className="fm-acc-in">
                    <Image src={photoSrc(part.photo.folder, part.photo.file)} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" />
                    <span className="fm-acc-no" aria-hidden="true">{no(i)}</span>
                    <div className="fm-acc-copy">
                      <h3>{part.title}</h3>
                      <p>{part.desc}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {partsStyle === "grid" && (
            <ul className="fm-tiles">
              {p.parts.items.map((part, i) => (
                <li key={part.title} className="fm-tile" data-reveal style={delay(i)}>
                  <div className="fm-tile-in">
                    <Image src={photoSrc(part.photo.folder, part.photo.file)} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" />
                    <div className="fm-tile-copy">
                      <span aria-hidden="true">{no(i)}</span>
                      <h3>{part.title}</h3>
                      <p>{part.desc}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {partsStyle === "rows" && (
            <ol className="fm-rows">
              {p.parts.items.map((part, i) => (
                <li key={part.title} className="fm-row" data-reveal>
                  <div className="fm-row-pic">
                    <div className="fm-row-pic-in">
                      <Image src={photoSrc(part.photo.folder, part.photo.file)} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
                    </div>
                  </div>
                  <div className="fm-row-copy">
                    <span aria-hidden="true">{no(i)}</span>
                    <h3>{part.title}</h3>
                    <p>{part.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
          {partsStyle === "steps" && (
            <ol className="fm-steps">
              {p.parts.items.map((part, i) => (
                <li key={part.title} className="fm-step" data-reveal style={delay(i)}>
                  <span className="fm-step-no" aria-hidden="true">{no(i)}</span>
                  <span className="fm-step-pic">
                    <Image src={photoSrc(part.photo.folder, part.photo.file)} alt="" fill sizes="(max-width: 640px) 100vw, 25vw" />
                  </span>
                  <h3>{part.title}</h3>
                  <p>{part.desc}</p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* 5. 다른 점 */}
      <section className="fm-strength" aria-labelledby="strength-title">
        <div className="dr-wrap">
          <header className="fm-head fm-head-center" data-reveal>
            <h2 id="strength-title">에스에스인터내셔널이 다른 점</h2>
          </header>

          <article className="fm-band" data-reveal>
            <div className="fm-band-in">
              <Image src={photoSrc(p.band.photo.folder, p.band.photo.file)} alt={p.band.photo.alt ?? ""} fill sizes="(max-width: 1200px) 100vw, 1152px" />
              <div className="fm-band-copy">
                <h3>{lines(p.band.title)}</h3>
                <p>{p.band.text}</p>
              </div>
            </div>
          </article>

          <div className="fm-split">
            {p.cards.map((card, i) => (
              <Card key={card.title} card={card} index={i} />
            ))}
          </div>
          <p className="fm-more">
            <Link href="/projects">
              실적 전체 보기 <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* 6. 문의 */}
      <section className="dr-contact" aria-labelledby={`${p.id}-contact-title`}>
        <div className="dr-wrap dr-contact-inner" data-reveal>
          <h2 id={`${p.id}-contact-title`}>
            <span className="dr-light">{p.contact[0]}</span>
            <br />
            {p.contact[1]}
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

export const detailStyles = `
.fm { word-break: keep-all; color: #111; background: #fff; }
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
.fm-worry-text { display: flex; flex-direction: column; padding: 26px 24px 30px; }
.fm-worry-text strong { font-size: 19px; line-height: 1.4; white-space: pre-line; }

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
.fm-sites-plain { display: grid; grid-template-columns: 1fr 1fr; column-gap: 24px; }
.fm-sites-plain li { gap: 12px; }
.fm-sites-plain li::before { content: ""; flex: none; width: 6px; height: 6px; border-radius: 50%; background: #0b2350; }
.fm-note { margin: 18px 0 0; font-size: 14px; line-height: 1.6; color: #6f7f99; }
.fm-tag { flex: none; padding: 3px 10px; border-radius: 4px; background: #0b2350; color: #fff; font-size: 12px; font-weight: 700; }
.fm-tag-off { background: #c9d0dc; color: #3a4a66; }
.fm-gear { display: grid; grid-template-columns: repeat(var(--cols, 5), 1fr); gap: 10px; list-style: none; margin: 0; padding: 0; }
.fm-gear li { display: flex; flex-direction: column; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; color: #333; text-align: center; }
.fm-gear-photo { position: relative; width: 100%; aspect-ratio: 1; overflow: hidden; border-radius: 12px; background: #fff; }
.fm-gear-photo img { object-fit: cover; transition: transform 0.5s ease; }

.fm-more { margin: 32px 0 0; text-align: right; }
.fm-more a { font-size: 15px; font-weight: 700; color: #6f7f99; text-decoration: underline; text-underline-offset: 6px; text-decoration-color: rgba(111, 127, 153, 0.4); transition: color 0.2s ease, text-decoration-color 0.2s ease; }
.fm-more a span { display: inline-block; transition: transform 0.25s ease; }

/* 문의 */
.dr-contact { background: #f2f2f2; padding: 110px 0 200px; }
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
/* 문의: 흐릿했다가 초점이 맞춰짐 */
.dr-contact-inner[data-reveal].is-armed { transform: scale(0.92); filter: blur(16px); }

/* ===== 배치 변형 ===== */

/* 머리: 글과 사진을 좌우로 (청소·미화) */
.fm-hero-split { min-height: 0; padding: clamp(56px, 9vh, 96px) 0; background: var(--alt, #f2f5fa); color: #111; }
.fm-hero-grid { position: relative; display: grid; grid-template-columns: 1fr 1.15fr; gap: clamp(32px, 5vw, 72px); align-items: center; width: 100%; }
.fm-hero-split .fm-crumb { color: #6f7f99; }
.fm-hero-split h1 { color: var(--ink, #0b2350); }
.fm-hero-split .fm-hero-lead { color: #444; }
.fm-hero-pic { position: relative; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 28px 28px 28px 120px; background: #dfe3ea; animation: fm-pic-in 1.3s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both; }
.fm-hero-pic img { object-fit: cover; animation: fm-zoom 2.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes fm-pic-in { from { clip-path: circle(0% at 70% 60%); } to { clip-path: circle(110% at 70% 60%); } }

/* 머리 아래 안전 띠 (주차·차량통제) */
.fm-tape { height: 14px; background: repeating-linear-gradient(-45deg, #f2b705 0 18px, #0b2350 18px 36px); }

/* 이런 고민: 번호 목록 */
.fm-wlist { list-style: none; margin: 0 auto; padding: 0; max-width: 960px; border-top: 1px solid var(--line, rgba(255, 255, 255, 0.18)); }
.fm-wrow { position: relative; display: grid; grid-template-columns: 96px 1fr 180px; align-items: center; gap: 24px; padding: 22px 8px; border-bottom: 1px solid var(--line, rgba(255, 255, 255, 0.18)); transition: background-color 0.35s ease, padding 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
.fm-wrow-no { font-size: clamp(32px, 3.4vw, 48px); font-weight: 800; letter-spacing: -0.04em; color: var(--acc, #8fb0ff); }
.fm-wrow strong { font-size: clamp(18px, 1.7vw, 23px); font-weight: 700; line-height: 1.45; }
.fm-wrow-pic { position: relative; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 10px; background: #1b2540; }
.fm-wrow-pic img { object-fit: cover; filter: grayscale(1) brightness(0.75); transition: filter 0.5s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }

/* 서비스 구성: 2×2 타일 (경호·경비) */
.fm-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; list-style: none; margin: 0; padding: 0; }
.fm-tile { position: relative; aspect-ratio: 16 / 10; }
.fm-tile-in { position: absolute; inset: 0; overflow: hidden; border-radius: 16px; background: #141d36; color: #fff; }
.fm-tile-in img { object-fit: cover; transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1); }
.fm-tile-in::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(5, 10, 25, 0.05) 30%, rgba(5, 10, 25, 0.9) 100%); transition: background-color 0.5s ease; }
.fm-tile-copy { position: absolute; z-index: 1; left: 28px; right: 28px; bottom: 26px; }
.fm-tile-copy span { display: block; margin-bottom: 10px; font-size: 13px; font-weight: 800; letter-spacing: 0.12em; color: var(--acc, #8fb0ff); }
.fm-tile-copy h3 { margin: 0; font-size: clamp(22px, 2.2vw, 30px); font-weight: 800; letter-spacing: -0.02em; }
.fm-tile-copy p { max-height: 0; margin: 0; overflow: hidden; font-size: 16px; line-height: 1.6; color: rgba(255, 255, 255, 0.85); white-space: pre-line; opacity: 0; transition: max-height 0.5s ease, margin 0.5s ease, opacity 0.4s ease; }

/* 서비스 구성: 좌우 번갈아 (청소·미화) */
.fm-rows { display: flex; flex-direction: column; gap: clamp(48px, 7vw, 88px); list-style: none; margin: 0; padding: 0; }
.fm-row { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(32px, 5vw, 72px); align-items: center; }
.fm-row:nth-child(even) .fm-row-pic { order: 2; }
.fm-row-pic { position: relative; aspect-ratio: 16 / 10; }
.fm-row-pic-in { position: absolute; inset: 0; overflow: hidden; border-radius: 24px; background: #dfe3ea; }
.fm-row-pic-in img { object-fit: cover; transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
.fm-row-copy span { display: block; font-size: clamp(56px, 6vw, 88px); font-weight: 800; line-height: 1; letter-spacing: -0.05em; color: var(--acc, #003594); opacity: 0.25; }
.fm-row-copy h3 { margin: 14px 0 0; font-size: clamp(24px, 2.4vw, 32px); font-weight: 800; letter-spacing: -0.02em; color: var(--ink, #0b2350); }
.fm-row-copy p { margin: 14px 0 0; font-size: 17px; line-height: 1.7; color: #555; white-space: pre-line; }

/* 서비스 구성: 순서 단계 (주차·차량통제) */
.fm-steps { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; list-style: none; margin: 0; padding: 0; }
.fm-steps::before { content: ""; position: absolute; top: 27px; left: 28px; right: 28px; border-top: 2px dashed rgba(11, 35, 80, 0.25); }
.fm-step { position: relative; display: flex; flex-direction: column; }
.fm-step-no { position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; margin-bottom: 22px; border-radius: 50%; background: var(--acc, #f2b705); color: #0b2350; font-size: 17px; font-weight: 800; box-shadow: 0 0 0 8px var(--alt, #eef2fa); }
.fm-step-pic { position: relative; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 12px; background: #dfe3ea; }
.fm-step-pic img { object-fit: cover; transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.fm-step h3 { margin: 20px 0 0; font-size: 20px; font-weight: 800; color: #0b2350; letter-spacing: -0.02em; }
.fm-step p { margin: 10px 0 0; font-size: 15px; line-height: 1.65; color: #555; white-space: pre-line; }

/* 변형 등장 모션 (관찰 대상은 자르지 않고 안쪽만) */
.fm-wrow[data-reveal].is-armed { transform: translateX(-48px); }
.fm-tile[data-reveal].is-armed { opacity: 1; transform: none; }
.fm-tile .fm-tile-in { clip-path: inset(0 round 16px); transition: clip-path 1.2s cubic-bezier(0.77, 0, 0.18, 1) calc(var(--d, 0ms) * 1.4); }
.fm-tile.is-armed .fm-tile-in { clip-path: inset(0 100% 0 0 round 16px); }
.fm-tile.is-shown .fm-tile-in img { animation: fm-unzoom 1.8s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--d, 0ms) * 1.4) backwards; }
.fm-row[data-reveal].is-armed { opacity: 1; transform: none; }
.fm-row .fm-row-pic-in { clip-path: circle(80% at 50% 50%); transition: clip-path 1.4s cubic-bezier(0.65, 0, 0.35, 1); }
.fm-row.is-armed .fm-row-pic-in { clip-path: circle(0% at 50% 50%); }
.fm-row .fm-row-copy { transition: opacity 0.9s ease 0.35s, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.35s; }
.fm-row.is-armed .fm-row-copy { opacity: 0; transform: translateY(32px); }
.fm-step[data-reveal].is-armed { transform: translateY(48px); }
.fm-step .fm-step-no { transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) calc(var(--d, 0ms) + 250ms); }
.fm-step.is-armed .fm-step-no { transform: scale(0); }

/* ===== 분위기 ===== */

/* 경호·경비: 어두운 */
.fm-theme-dark { --acc: #6f97ff; --line: rgba(255, 255, 255, 0.14); background: #0a1020; color: #fff; }
.fm-theme-dark .fm-hero { min-height: clamp(460px, 80vh, 760px); }
.fm-theme-dark .fm-hero-shade { background: linear-gradient(90deg, rgba(5, 9, 20, 0.92) 0%, rgba(5, 9, 20, 0.6) 55%, rgba(5, 9, 20, 0.35) 100%); }
.fm-theme-dark .fm-hero-bg { filter: grayscale(0.5); }
.fm-theme-dark .fm-head p { color: #a7b3cc; }
.fm-theme-dark .fm-facts { border-top-color: var(--acc); }
.fm-theme-dark .fm-facts li { border-color: var(--line); }
.fm-theme-dark .fm-facts span { color: #8b98b5; }
.fm-theme-dark .fm-facts strong { color: #fff; }
.fm-theme-dark .fm-worry { background: #0f1830; }
.fm-theme-dark .fm-parts { background: #0a1020; }
.fm-theme-dark .fm-split-card { background: #121b33; }
.fm-theme-dark .fm-split-card h3 { color: #fff; }
.fm-theme-dark .fm-split-card > p, .fm-theme-dark .fm-note { color: #a7b3cc; }
.fm-theme-dark .fm-sites li { border-color: var(--line); color: #dbe1ee; }
.fm-theme-dark .fm-tag { background: var(--acc); color: #0a1020; }
.fm-theme-dark .fm-tag-off { background: #26324f; color: #a7b3cc; }
.fm-theme-dark .fm-gear li { color: #dbe1ee; }
.fm-theme-dark .fm-more a { color: #8b98b5; text-decoration-color: rgba(139, 152, 181, 0.4); }
.fm-theme-dark .dr-contact { background: #0f1830; color: #fff; }
.fm-theme-dark .dr-btn-navy { background: var(--acc); color: #0a1020; }
.fm-theme-dark .dr-btn-line { border-color: rgba(255, 255, 255, 0.4); color: #fff; }

/* 청소·미화: 밝은 민트 */
.fm-theme-fresh { --acc: #12917f; --ink: #0b4f47; --alt: #eaf6f3; --line: #d3e7e2; }
.fm-theme-fresh .fm-facts { border-top-color: var(--acc); }
.fm-theme-fresh .fm-facts span { color: #5b8a83; }
.fm-theme-fresh .fm-facts strong { color: var(--ink); }
.fm-theme-fresh .fm-worry { background: var(--alt); color: #111; }
.fm-theme-fresh .fm-worry-card { box-shadow: 0 10px 30px rgba(11, 79, 71, 0.08); }
.fm-theme-fresh .fm-parts { background: #fff; }
.fm-theme-fresh .fm-band-in { background: var(--ink); }
.fm-theme-fresh .fm-band-in::after { background: linear-gradient(90deg, rgba(5, 40, 36, 0.1) 0%, rgba(5, 40, 36, 0.85) 62%); }
.fm-theme-fresh .fm-split-card { background: var(--alt); }
.fm-theme-fresh .fm-split-card h3 { color: var(--ink); }
.fm-theme-fresh .fm-sites li { border-color: var(--line); }
.fm-theme-fresh .fm-sites-plain li::before { background: var(--acc); }
.fm-theme-fresh .dr-contact { background: var(--alt); }
.fm-theme-fresh .dr-btn-navy, .fm-theme-fresh .fm-float-btn { background: var(--acc); }
.fm-theme-fresh .fm-float-phone { color: var(--ink); }

/* 주차·차량통제: 남색과 안전 노랑 */
.fm-theme-signal { --acc: #f2b705; --alt: #eef2fa; --line: rgba(255, 255, 255, 0.16); }
.fm-theme-signal .fm-hero-shade { background: linear-gradient(90deg, rgba(11, 35, 80, 0.9) 0%, rgba(11, 35, 80, 0.55) 60%, rgba(11, 35, 80, 0.25) 100%); }
.fm-theme-signal .fm-hero h1 { color: #fff; }
.fm-theme-signal .fm-hero-lead { border-left: 4px solid var(--acc); padding-left: 16px; }
.fm-theme-signal .fm-facts { border-top: 4px solid var(--acc); }
.fm-theme-signal .fm-worry { background: #0b2350; }
.fm-theme-signal .fm-parts { background: var(--alt); }
.fm-theme-signal .fm-band-in::after { background: linear-gradient(90deg, rgba(11, 35, 80, 0.2) 0%, rgba(11, 35, 80, 0.9) 62%); }
.fm-theme-signal .fm-band-copy h3 { box-shadow: inset 0 -10px 0 rgba(242, 183, 5, 0.45); display: inline; }
.fm-theme-signal .fm-sites-plain li::before { width: 10px; height: 10px; border-radius: 2px; background: var(--acc); }
.fm-theme-signal .dr-btn-navy { background: #0b2350; box-shadow: inset 0 -4px 0 var(--acc); }
.fm-theme-signal .fm-float-btn { background: #0b2350; box-shadow: inset 0 -4px 0 var(--acc); }

@media (hover: hover) {
  .fm-wrow:hover { padding-left: 24px; background: rgba(255, 255, 255, 0.04); }
  .fm-wrow:hover .fm-wrow-pic img { filter: none; transform: scale(1.06); }
  .fm-tile:hover .fm-tile-in img { transform: scale(1.06); }
  .fm-tile:hover .fm-tile-copy p { max-height: 100px; margin-top: 10px; opacity: 1; }
  .fm-row:hover .fm-row-pic-in img { transform: scale(1.05); }
  .fm-step:hover .fm-step-pic img { transform: scale(1.06); }
  .fm-theme-fresh .dr-btn-navy:hover, .fm-theme-fresh .fm-float-btn:hover { background: var(--ink); }
  .fm-theme-dark .dr-btn-navy:hover { background: #fff; }
  .fm-theme-dark .dr-btn-line:hover { background: #fff; border-color: #fff; color: #0a1020; }
  .fm-theme-dark .fm-more a:hover { color: #fff; text-decoration-color: #fff; }
}

@media (max-width: 1000px) {
  .fm-steps { grid-template-columns: repeat(2, 1fr); row-gap: 40px; }
  .fm-steps::before { display: none; }
}
@media (max-width: 900px) {
  .fm-hero-grid { grid-template-columns: 1fr; }
  .fm-hero-pic { border-radius: 20px 20px 20px 64px; }
  .fm-row { grid-template-columns: 1fr; gap: 20px; }
  .fm-row:nth-child(even) .fm-row-pic { order: 0; }
}
@media (max-width: 760px) {
  .fm-tiles { grid-template-columns: 1fr; }
  .fm-tile-copy p { max-height: none; margin-top: 10px; opacity: 1; }
}
@media (max-width: 640px) {
  .fm-wrow { grid-template-columns: 52px 1fr; gap: 14px; padding: 18px 4px; }
  .fm-wrow-pic { display: none; }
  .fm-steps { grid-template-columns: 1fr; }
  .fm-tile-copy { left: 20px; right: 20px; bottom: 20px; }
}

@media (hover: hover) {
  .fm-float-btn:hover { background: #002a78; }
  .fm-worry-card:hover { transform: translateY(-8px); box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3); }
  .fm-worry-card:hover .fm-worry-photo img { transform: scale(1.06); }
  .fm-gear li:hover .fm-gear-photo img { transform: scale(1.08); }
  .fm-more a:hover { color: #0b2350; text-decoration-color: #0b2350; }
  .fm-more a:hover span { transform: translateX(4px); }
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
  .fm-split { grid-template-columns: 1fr; }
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
  .fm-head { margin-bottom: 36px; }
  .fm-head p br { display: none; }
  .fm-intro, .fm-worry, .fm-parts, .fm-strength { padding: 72px 0; }
  .fm-worry-list { grid-template-columns: 1fr; }
  .fm-acc-copy { left: 22px; right: 22px; bottom: 22px; }
  .fm-facts li { padding: 22px 16px; }
  .fm-band { aspect-ratio: 3 / 4; }
  .fm-gear { grid-template-columns: repeat(3, 1fr); }
  .fm-sites-plain { grid-template-columns: 1fr; }
  .fm-float { left: 12px; right: 12px; bottom: 12px; justify-content: space-between; gap: 10px; padding: 8px 8px 8px 18px; transform: none; animation-name: fm-float-in-m; }
  .fm-float-label { display: none; }
  .fm-float-phone { font-size: 17px; }
  @keyframes fm-float-in-m { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
  .dr-contact { padding: 72px 0 140px; }
  .dr-btn { flex: 1 1 100%; }
}
`;
