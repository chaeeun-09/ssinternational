"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/nav";
import { company } from "@/lib/publicContent";

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // 메인에서는 맨 위일 때 투명 바(흰 글씨), 스크롤하면 흰 바로 바뀜. 다른 페이지는 처음부터 흰 바.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !isHome || scrolled || open;
  const className = ["site-header", isHome ? "site-header--home" : "", solid ? "site-header--solid" : ""]
    .filter(Boolean)
    .join(" ");

  // 지금 보고 있는 페이지가 속한 메뉴 (고객센터는 /support 아래 전체)
  const isCurrent = (href: string) => {
    if (isHome) return false;
    const base = href.startsWith("/support") ? "/support" : href;
    return pathname === base || pathname.startsWith(`${base}/`);
  };

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  return (
    <header className={className}>
      <div className="site-header__inner">
        <Link href="/" className="site-header__logo" onClick={close}>
          주식회사 에스에스인터내셔널
        </Link>
        <nav aria-label="주 메뉴" className="site-header__desktop-nav">
          <ul className="gnb">
            {NAV.map((item) => (
              <li key={item.href} className="gnb__item">
                <Link href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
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
        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => (open ? close() : setOpen(true))}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* 모바일 전체 메뉴: 흰 패널, 큰 메뉴 항목(하위는 펼침), 회사 정보 */}
      <div id="mobile-menu" className={open ? "m-menu is-open" : "m-menu"} aria-hidden={!open}>
        <div className="m-menu__top">
          <button type="button" className="m-menu__close" onClick={close} aria-label="메뉴 닫기">
            ✕
          </button>
        </div>
        <p className="m-menu__logo">{company.name}</p>
        <nav aria-label="모바일 주 메뉴">
          <ul className="m-menu__list">
            {NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = expanded === item.href;
              return (
                <li key={item.href}>
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        className="m-menu__item"
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : item.href)}
                      >
                        {item.label}
                        <span className={isOpen ? "m-menu__caret is-open" : "m-menu__caret"} aria-hidden="true" />
                      </button>
                      {isOpen && (
                        <ul className="m-menu__sub">
                          {item.children?.map((child) => (
                            <li key={child.href + child.label}>
                              <Link href={child.href} onClick={close}>{child.label}</Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link href={item.href} className="m-menu__item" onClick={close}>
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <address className="m-menu__info">
          <p>{company.name}</p>
          <p>{company.address}</p>
          <p>T. {company.phone} / F. {company.fax}</p>
        </address>
      </div>
    </header>
  );
}
