import Link from "next/link";
const FOOTER_NAV = [
  { href: "/privacy", label: "개인정보처리방침" },
  { href: "/terms", label: "이용약관" },
  { href: "/sitemap", label: "사이트맵" },
] as const;
import { company } from "@/lib/publicContent";

const siteLinks = [
  { title: "회사소개", links: [
    { href: "/about", label: "대표이사 인사말" },
    { href: "/about/history", label: "회사 연혁" },
    { href: "/about/organization", label: "조직도" },
  ] },
  { title: "사업영역", links: [
    { href: "/services/security", label: "경호·경비·보안" },
    { href: "/services/cleaning", label: "청소·미화" },
    { href: "/services/subcontract", label: "도급현황" },
  ] },
  { title: "고객센터", links: [
    { href: "/quote", label: "견적 문의하기" },
    { href: "/projects", label: "주요실적" },
    { href: "/support/notice", label: "공지사항" },
    { href: "/support/faq", label: "FAQ" },
  ] },
] as const;

const naverMapUrl = `https://map.naver.com/p/search/${encodeURIComponent(company.address)}`;

export default function SiteFooter() {
  return (
    <footer data-ssi-footer>
      <style>{footerStyles}</style>
      <div className="ssi-footer-inner">
        <div className="ssi-footer-grid">
          <div className="ssi-footer-company">
            <p className="ssi-footer-name">{company.name}</p>
            <dl>
              <div><dt>대표이사</dt><dd>{company.representative}</dd></div>
              <div><dt>주소</dt><dd>{company.address}</dd></div>
              <div><dt>대표전화</dt><dd><a href={company.phoneHref}><span>{company.phone}</span></a></dd></div>
              <div><dt>팩스</dt><dd>{company.fax}</dd></div>
              <div><dt>사업자등록번호</dt><dd>[확인필요]</dd></div>
            </dl>
          </div>

          {siteLinks.map(({ title, links }) => (
            <nav key={title} aria-label={`${title} 바로가기`} className="ssi-footer-links">
              <p className="ssi-footer-title">{title}</p>
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}><Link href={href}><span>{label}</span></Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="ssi-footer-location">
          <div>
            <p className="ssi-footer-title">오시는 길</p>
            <p>{company.address}</p>
          </div>
          <div className="ssi-footer-actions">
            <Link href="/about/location" className="ssi-footer-btn ssi-footer-btn-solid">오시는 길 보기</Link>
            <a href={naverMapUrl} className="ssi-footer-btn" target="_blank" rel="noreferrer">네이버 지도 열기 ↗</a>
          </div>
        </div>

        <div className="ssi-footer-bottom">
          <nav aria-label="하단 정책 메뉴">
            <ul>
              {FOOTER_NAV.map(({ href, label }) => (
                <li key={href}><Link href={href}><span>{label}</span></Link></li>
              ))}
            </ul>
          </nav>
          <p>© {company.name}. All rights reserved.</p>
          <p className="ssi-footer-credit">사진 출처 <a href="https://ssinternational.kr/"><span>에스에스인터내셔널 공식 홈페이지</span></a></p>
        </div>
      </div>
    </footer>
  );
}

const footerStyles = `
  [data-ssi-footer] {
    padding: 3.5rem clamp(1.25rem, 4vw, 2.5rem) 2rem;
    background: #0f1b3d;
    color: #cbd5e1;
    font-size: 0.9375rem;
    line-height: 1.6;
  }

  [data-ssi-footer] .ssi-footer-inner {
    width: min(100%, 75rem);
    margin-inline: auto;
  }

  [data-ssi-footer] :is(p, ul, dl, dd) { margin: 0; padding: 0; }
  [data-ssi-footer] ul { list-style: none; }
  [data-ssi-footer] a { color: inherit; text-decoration: none; }
  [data-ssi-footer] a:hover { color: #8fb0ff; }
  [data-ssi-footer] a:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

  [data-ssi-footer] .ssi-footer-grid {
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr 1fr;
    gap: 2.5rem;
    padding-bottom: 2.5rem;
    border-bottom: 1px solid rgb(255 255 255 / 0.12);
  }

  [data-ssi-footer] .ssi-footer-name { margin-bottom: 1rem; color: #ffffff; font-size: 1.125rem; font-weight: 700; }

  [data-ssi-footer] .ssi-footer-company dl { display: grid; gap: 0.5rem; }
  [data-ssi-footer] .ssi-footer-company dl > div { display: grid; grid-template-columns: 6.5rem minmax(0, 1fr); gap: 0.75rem; }
  [data-ssi-footer] .ssi-footer-company dt { color: #8f9bb3; font-size: 0.875rem; }
  [data-ssi-footer] .ssi-footer-company dd { word-break: keep-all; overflow-wrap: anywhere; }

  [data-ssi-footer] .ssi-footer-title { margin-bottom: 1rem; color: #ffffff; font-weight: 700; }
  [data-ssi-footer] .ssi-footer-links li + li { margin-top: 0.6rem; }

  [data-ssi-footer] .ssi-footer-location {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1.25rem 2rem;
    padding-block: 2rem;
    border-bottom: 1px solid rgb(255 255 255 / 0.12);
  }
  [data-ssi-footer] .ssi-footer-location .ssi-footer-title { margin-bottom: 0.25rem; }
  [data-ssi-footer] .ssi-footer-location p:not(.ssi-footer-title) { word-break: keep-all; }
  [data-ssi-footer] .ssi-footer-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
  [data-ssi-footer] .ssi-footer-btn {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 20px;
    border: 1px solid rgb(255 255 255 / 0.35);
    border-radius: 4px;
    color: #ffffff;
  }
  [data-ssi-footer] .ssi-footer-btn:hover { border-color: #8fb0ff; color: #8fb0ff; }
  [data-ssi-footer] .ssi-footer-btn-solid { background: #1f5bd6; border-color: #1f5bd6; }
  [data-ssi-footer] .ssi-footer-btn-solid:hover { background: #1849b0; border-color: #1849b0; color: #ffffff; }

  [data-ssi-footer] .ssi-footer-bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem 2rem;
    padding-top: 1.5rem;
    color: #8f9bb3;
    font-size: 0.875rem;
  }
  [data-ssi-footer] .ssi-footer-bottom ul { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; }
  [data-ssi-footer] .ssi-footer-bottom a { color: #cbd5e1; }
  [data-ssi-footer] .ssi-footer-credit a { color: #8f9bb3; text-decoration: underline; text-underline-offset: 3px; }

  @media (max-width: 960px) {
    [data-ssi-footer] .ssi-footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 720px) {
    [data-ssi-footer] .ssi-footer-grid { grid-template-columns: minmax(0, 1fr); gap: 2rem; }
    [data-ssi-footer] .ssi-footer-company dl > div { grid-template-columns: 5.5rem minmax(0, 1fr); }
  }
`;
