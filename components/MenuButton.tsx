"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { nav, works } from "@/lib/content";

/**
 * 햄버거 버튼 + 전체 화면 메뉴(<dialog>).
 * showModal() 로 열어서 포커스 가두기·Esc 닫기·닫힌 뒤 버튼으로 포커스 되돌리기를 브라우저에 맡긴다.
 * 860px 이하에서는 오른쪽 내비가 숨겨지므로 이 메뉴가 유일한 내비다.
 */
export function MenuButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function show() {
    dialogRef.current?.showModal();
    setOpen(true);
  }
  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        className="menu-button"
        aria-label="메뉴 열기"
        aria-controls="site-menu"
        aria-expanded={open}
        onClick={show}
      >
        <span />
        <span />
      </button>
      <dialog id="site-menu" ref={dialogRef} className="site-menu" aria-label="전체 메뉴" onClose={() => setOpen(false)}>
        <div className="wrap site-menu-inner">
          <div className="site-menu-top">
            <button type="button" className="site-menu-close" aria-label="메뉴 닫기" onClick={close}>
              <span />
              <span />
            </button>
          </div>
          <div className="site-menu-body">
            <ol className="site-menu-list">
              {nav.map((item) => (
                <li key={item.key}>
                  <a href={item.href} onClick={close}>
                    <span className="site-menu-num">{item.num}</span>
                    <span className="site-menu-label">{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="site-menu-works">
              <p className="site-menu-eyebrow">Works</p>
              {works.map((w) => (
                <Link key={w.slug} href={`/works/${w.slug}`} className="ul" onClick={close}>
                  {w.title} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
