import Link from "next/link";

// TODO: 사업자 정보, 대표 연락처, 주소는 실제 값으로 채울 것 (현재 placeholder)
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__company">주식회사 에스에스인터내셔널</p>
        <p className="site-footer__info">
          사업자등록번호 000-00-00000 · 대표 000 · 주소 (주소 입력 예정) · 전화 000-0000-0000
        </p>
        <ul className="site-footer__links">
          <li><Link href="/privacy">개인정보처리방침</Link></li>
          <li><Link href="/terms">이용약관</Link></li>
          <li><Link href="/sitemap">사이트맵</Link></li>
        </ul>
        <p className="site-footer__copy">© 주식회사 에스에스인터내셔널. All rights reserved.</p>
      </div>
    </footer>
  );
}
