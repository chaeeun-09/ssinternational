"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV } from "@/lib/nav";
import { company } from "@/lib/publicContent";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const className = "site-header site-header--solid";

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
