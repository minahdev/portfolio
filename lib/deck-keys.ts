/**
 * 포커스가 덱 밖(위에 고정된 머리 띠 등)에 있을 때 덱으로 넘겨 줄 키.
 * 덱 안에 포커스가 있으면 브라우저가 알아서 스크롤하므로 이 함수는 쓰지 않는다.
 * Space·Enter 는 버튼·링크를 누르는 키라 넘기지 않는다.
 *
 * ⚠ 테스트가 Node 로 직접 읽는다 — import 없이, 지울 수 있는 TS 문법만.
 */
export type DeckKeyAction = "next" | "prev" | "first" | "last" | null;

export function deckKeyAction(key: string): DeckKeyAction {
  switch (key) {
    case "PageDown":
    case "ArrowDown":
      return "next";
    case "PageUp":
    case "ArrowUp":
      return "prev";
    case "Home":
      return "first";
    case "End":
      return "last";
    default:
      return null;
  }
}
