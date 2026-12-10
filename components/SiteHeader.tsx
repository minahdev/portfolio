import { nav, type NavKey } from "@/lib/content";
import { MenuButton } from "./MenuButton";

/**
 * 머리 띠 — 햄버거 + 번호 내비.
 * current 는 처음 그릴 때 굵게 표시할 항목. 메인 덱에서는 site-behaviors 가 보는 장에 맞춰
 * aria-current 와 data-tone(검은 장이면 dark)을 바꾼다.
 */
export function SiteHeader({ current }: { current: NavKey }) {
  return (
    <header className="site-header" data-tone="light">
      <div className="wrap site-header-inner">
        <MenuButton />
        <nav className="site-nav" aria-label="주요 메뉴">
          {nav.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="site-nav-link"
              data-nav={item.key}
              aria-current={item.key === current ? "true" : undefined}
            >
              <span className="site-nav-num">{item.num}</span>
              <span className="site-nav-label">{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
