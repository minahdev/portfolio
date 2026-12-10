/**
 * 등장 효과의 "언제" — data-enter 가 붙은 부분이 처음 화면에 들어오면 data-entered 를 붙인다(한 번만).
 * 움직임 자체는 CSS(app/styles/enter.css)가 한다.
 *
 * IntersectionObserver 는 화면(뷰포트) 기준이고 스크롤 상자의 잘림도 계산하므로
 * 덱(.deck 이 스크롤)이든 휴대폰(창이 스크롤)이든 같은 코드로 된다.
 * 화면 아래 10% 는 빼고 본다 — 살짝 걸친 순간이 아니라 들어오는 게 보일 때 움직이게.
 */
export function mountChapterEnter(): () => void {
  const docEl = document.documentElement;
  const parts = Array.from(document.querySelectorAll<HTMLElement>("[data-enter]:not([data-entered])"));
  const show = (el: Element) => el.setAttribute("data-entered", "");
  docEl.classList.add("enter-live");

  if (!("IntersectionObserver" in window)) {
    parts.forEach(show);
    return () => docEl.classList.remove("enter-live");
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        show(e.target);
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0 },
  );
  parts.forEach((el) => io.observe(el));

  return () => {
    io.disconnect();
    docEl.classList.remove("enter-live");
  };
}
