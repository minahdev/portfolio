/**
 * 메인(덱)에서 다른 페이지로 떠나는 링크를 누를 때, 지금 보던 장을 메인 주소의 해시로 남긴다.
 * 그러면 브라우저 "뒤로"로 돌아왔을 때 site-behaviors 의 해시 도착이 그 장에 세운다
 * (덱은 창이 아니라 .deck 이 스크롤해서 브라우저의 스크롤 복원이 닿지 않는다).
 *
 * 남길 해시("#works")를 돌려주고, 같은 페이지 안 링크·바깥 사이트·이미 같은 해시면 null.
 *
 * ⚠ 테스트가 Node 로 직접 읽는다 — import 없이, 지울 수 있는 TS 문법만.
 */
export function hashToRemember(current: string | null, href: string, here: string): string | null {
  if (!current) return null;
  let to: URL;
  let from: URL;
  try {
    to = new URL(href, here);
    from = new URL(here);
  } catch {
    return null;
  }
  if (to.origin !== from.origin || to.pathname === from.pathname) return null;
  const hash = `#${current}`;
  return from.hash === hash ? null : hash;
}
