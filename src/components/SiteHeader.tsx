import Link from "next/link";
import { NAV } from "@/lib/nav";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__logo">
          주식회사 에스에스인터내셔널
        </Link>
        <nav aria-label="주 메뉴">
          <ul className="gnb">
            {NAV.map((item) => (
              <li key={item.href} className="gnb__item">
                <Link href={item.href}>{item.label}</Link>
                {item.children && (
                  <ul className="gnb__sub">
                    {item.children.map((child) => (
                      <li key={child.href + child.label}>
                        <Link href={child.href}>{child.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
