/**
 * 화면의 세로 위치 y 에 걸친 장(chapter)의 id.
 * rects 는 위에서 아래 순서의 장 범위([top, bottom)). 어느 장에도 안 걸리면
 * y 가 첫 장보다 위일 때 첫 장, 아니면 마지막 장을 준다. 장이 없으면 null.
 *
 * ⚠ 테스트가 Node 로 직접 읽는다 — import 없이, 지울 수 있는 TS 문법만.
 */
export function chapterAt(rects: ReadonlyArray<{ id: string; top: number; bottom: number }>, y: number): string | null {
  if (rects.length === 0) return null;
  for (const r of rects) {
    if (y >= r.top && y < r.bottom) return r.id;
  }
  return y < rects[0].top ? rects[0].id : rects[rects.length - 1].id;
}
