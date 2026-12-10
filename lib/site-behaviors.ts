/**
 * 메인 페이지의 덱(한 화면씩 넘기기) 동작.
 *
 * - 덱 켜기/끄기: CSS 덱 블록이 .deck 에 심는 --deck-ready 로 "CSS 가 실제로 덱을 열었는가"를 판정한다
 *   (DECK_QUERY 와 CSS 가 어긋나도 갈라지지 않게). 조건을 벗어나면 평범한 세로 스크롤로 돌아간다.
 * - is-tall 안전장치: 화면보다 긴 장만 스냅을 풀어 내용이 잘리지 않게 한다.
 * - 지금 장 추적: 머리 띠 뒤의 장이 검으면 띠도 검게(data-tone), 화면 가운데 장의 내비 항목을 굵게(aria-current).
 * - 해시 도착: /#arda 처럼 들어오면 덱이 켜진 뒤 그 장으로 간다.
 * 휠은 가로채지 않는다 — 넘김은 CSS 스크롤 스냅이 한다.
 * 반환 함수가 붙인 것을 전부 되돌린다(.js-deck 포함) — 상세 페이지로 가면 화면 고정이 풀린다.
 */
import { chapterAt } from "./chapter-at";
import { DECK_QUERY } from "./deck-query";
import { deckKeyAction } from "./deck-keys";
import { hashToRemember } from "./remember-chapter";

type Cleanup = () => void;

export function mountSiteBehaviors(): Cleanup {
  const doc = document;
  const docEl = doc.documentElement;
  const cleanups: Cleanup[] = [];
  let disposed = false;

  function listen(target: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions) {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  }

  const deck = doc.getElementById("deck");
  const chapters = Array.from(doc.querySelectorAll<HTMLElement>(".chapter"));
  const header = doc.querySelector<HTMLElement>(".site-header");
  const navLinks = Array.from(doc.querySelectorAll<HTMLElement>(".site-nav-link"));
  if (!deck || chapters.length === 0) return () => {};

  docEl.classList.add("js");
  cleanups.push(() => docEl.classList.remove("js-deck"));

  let deckOn = false;

  function deckApplies() {
    let v = "";
    try {
      v = getComputedStyle(deck!).getPropertyValue("--deck-ready").trim();
    } catch {
      v = "";
    }
    if (v === "1") return true;
    if (v === "0") return false;
    try {
      return window.matchMedia(DECK_QUERY).matches;
    } catch {
      return false;
    }
  }

  /* 장의 "흐름 콘텐츠" 높이 — 패딩 + 흐름에 있는 직계 자식(마진 포함)의 합.
     scrollHeight 는 absolute 장식까지 섞여 멀쩡한 장을 긴 장으로 오판할 수 있어서 쓰지 않는다. */
  function contentHeight(el: HTMLElement) {
    const cs = getComputedStyle(el);
    let h = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    for (const child of Array.from(el.children) as HTMLElement[]) {
      const c = getComputedStyle(child);
      if (c.position === "absolute" || c.position === "fixed") continue;
      h += child.offsetHeight + parseFloat(c.marginTop) + parseFloat(c.marginBottom);
    }
    return h;
  }

  /* 가두지 않기: 내용이 화면보다 긴 장만 스냅을 푼다. 하나라도 있으면 컨테이너 전체를 proximity 로 낮춘다
     — mandatory 는 스냅 대상이 아닌 구간에 머무는 사람을 가장 가까운 스냅 지점으로 도로 끌고 가기 때문이다. */
  function tallCheck() {
    chapters.forEach((c) => c.classList.remove("is-tall"));
    deck!.classList.remove("is-loose");
    if (!deckOn) return;
    const h = deck!.clientHeight;
    if (h < 1) return;
    let tall = false;
    for (const c of chapters) {
      if (contentHeight(c) > h + 2) {
        c.classList.add("is-tall");
        tall = true;
      }
    }
    if (tall) deck!.classList.add("is-loose");
  }

  /* ---------------- 지금 장 추적 ---------------- */
  let lastTone = "";
  let lastNav = "";
  function setTone(tone: string) {
    if (tone === lastTone || !header) return;
    lastTone = tone;
    header.setAttribute("data-tone", tone);
  }
  function setNav(key: string) {
    if (key === lastNav) return;
    lastNav = key;
    for (const a of navLinks) {
      if (a.dataset.nav === key) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    }
  }
  function chapterById(id: string | null) {
    return id ? chapters.find((c) => c.id === id) : undefined;
  }

  function chapterRects() {
    return chapters.map((c) => {
      const r = c.getBoundingClientRect();
      return { id: c.id, top: r.top, bottom: r.bottom };
    });
  }

  let ticking = false;
  function track() {
    ticking = false;
    if (disposed) return;
    if (!deckOn) {
      setTone("light");
      setNav("home");
      return;
    }
    const rects = chapterRects();
    const headerMid = header ? header.getBoundingClientRect().height / 2 : 0;
    setTone(chapterById(chapterAt(rects, headerMid))?.dataset.tone === "dark" ? "dark" : "light");
    setNav(chapterById(chapterAt(rects, window.innerHeight / 2))?.dataset.nav ?? "home");
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(track);
  }
  function remeasure() {
    if (disposed) return;
    tallCheck();
    track();
  }

  // 스크롤 주체가 모드에 따라 바뀐다(덱: .deck, 아니면 window) — 바뀔 때마다 다시 붙인다
  let bound: EventTarget | null = null;
  function bindScroll() {
    const target: EventTarget = deckOn ? deck! : window;
    if (target === bound) return;
    bound?.removeEventListener("scroll", onScroll);
    bound = target;
    bound.addEventListener("scroll", onScroll, { passive: true });
  }
  cleanups.push(() => {
    bound?.removeEventListener("scroll", onScroll);
    bound = null;
  });

  /** 포커스가 아직 body 에 있을 때만 .deck 으로 넘겨 ↓·PageDown·Space 가 처음부터 먹게 한다 */
  function focusDeck() {
    if (doc.activeElement && doc.activeElement !== doc.body) return;
    deck!.focus({ preventScroll: true });
  }

  /** /#arda 처럼 들어왔으면 그 장으로 — 덱이 켜지기 전에 브라우저가 창을 스크롤해 둔 경우를 바로잡는다 */
  function arriveAtHash() {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? doc.getElementById(id) : null;
    if (target && target.classList.contains("chapter")) target.scrollIntoView({ block: "start", behavior: "instant" });
  }

  /* ---------------- 덱 모드 스위치 ---------------- */
  let inited = false;
  function apply(on: boolean) {
    if (inited && on === deckOn) return;
    const first = !inited;
    inited = true;
    deckOn = on;
    docEl.classList.toggle("js-deck", deckOn);
    if (deckOn) {
      deck!.setAttribute("tabindex", "0");
      focusDeck();
    } else {
      deck!.removeAttribute("tabindex");
    }
    bindScroll();
    lastTone = "";
    lastNav = "";
    remeasure();
    if (first && deckOn) arriveAtHash();
    // 스냅·머리 띠 고정이 적용된 뒤 한 번 더 (레이아웃이 한 프레임 늦게 잡히는 경우)
    window.requestAnimationFrame(remeasure);
  }

  const evaluate = () => {
    if (!disposed) apply(deckApplies());
  };
  evaluate();

  try {
    const m = window.matchMedia(DECK_QUERY);
    listen(m, "change", evaluate);
  } catch {
    // matchMedia 가 없으면 리사이즈로만 따라간다
  }

  // DECK_QUERY 와 CSS 가 어긋나더라도 리사이즈에서 따라잡는다
  let rt: number | null = null;
  listen(window, "resize", () => {
    remeasure();
    if (rt) window.clearTimeout(rt);
    rt = window.setTimeout(() => {
      rt = null;
      evaluate();
    }, 160);
  }, { passive: true });
  cleanups.push(() => {
    if (rt) window.clearTimeout(rt);
  });

  // 장 링크(#about 등)로 옮겨 가면 브라우저가 포커스를 body 로 돌린다 — 덱에 다시 줘서 ↓·PageDown 이 이어서 먹게
  listen(window, "hashchange", () => {
    if (deckOn) focusDeck();
  });

  // 포커스가 덱 밖(고정된 머리 띠의 버튼·링크)에 있으면 PageDown 등이 아무것도 스크롤하지 못한다 — 덱으로 넘겨 준다
  listen(doc, "keydown", (ev) => {
    const e = ev as KeyboardEvent;
    if (!deckOn || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const target = e.target as HTMLElement | null;
    if (target && (deck!.contains(target) || target.closest("dialog, input, textarea, select, [contenteditable]"))) return;
    const action = deckKeyAction(e.key);
    if (!action) return;
    e.preventDefault();
    const page = deck!.clientHeight;
    if (action === "next") deck!.scrollBy({ top: page });
    else if (action === "prev") deck!.scrollBy({ top: -page });
    else deck!.scrollTo({ top: action === "first" ? 0 : deck!.scrollHeight });
  });

  // 다른 페이지로 떠나는 링크(프로젝트 자세히 보기 등)를 누르면 지금 장을 주소에 남긴다 — "뒤로"로 그 장에 돌아오게.
  // 캡처 단계라 next/link 가 이동을 시작하기 전에 지금 항목의 주소가 바뀐다.
  listen(
    doc,
    "click",
    (ev) => {
      const e = ev as MouseEvent;
      if (!deckOn || e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self")) return;
      const hash = hashToRemember(chapterAt(chapterRects(), window.innerHeight / 2), a.href, window.location.href);
      if (hash) window.history.replaceState(null, "", hash);
    },
    { capture: true },
  );

  listen(window, "load", remeasure);
  // 한글 서체는 미리 받지 않아서 늦게 온다 — 오면 높이가 바뀌니 다시 잰다
  doc.fonts?.ready.then(remeasure).catch(() => {});
  if (doc.fonts) listen(doc.fonts, "loadingdone", remeasure);

  return () => {
    disposed = true;
    deck.removeAttribute("tabindex");
    chapters.forEach((c) => c.classList.remove("is-tall"));
    deck.classList.remove("is-loose");
    cleanups.reverse().forEach((fn) => fn());
    cleanups.length = 0;
  };
}
