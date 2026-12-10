import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { site, nav, chapters, hero, about, works, getWork, timeline } from "../lib/content.ts";
import { chapterAt } from "../lib/chapter-at.ts";
import { DECK_QUERY } from "../lib/deck-query.ts";
import { deckKeyAction } from "../lib/deck-keys.ts";
import { hashToRemember } from "../lib/remember-chapter.ts";

const walk = (dir, ext) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(dir, e.name), ext) : e.name.endsWith(ext) ? [join(dir, e.name)] : []);
const allCss = () => walk("app", ".css").map((f) => readFileSync(f, "utf8")).join("\n");

const text = (rich) => rich.map((p) => (typeof p === "string" ? p : p.strong)).join("");

test("장 6개와 내비 연결", () => {
  assert.deepEqual(chapters.map((c) => c.id), ["home", "about", "timeline", "works", "arda", "contact"]);
  assert.deepEqual(chapters.map((c) => c.nav), ["home", "about", "about", "works", "works", "contact"]);
  assert.deepEqual(chapters.map((c) => c.tone), ["light", "dark", "light", "light", "light", "dark"]);
  assert.deepEqual(nav.map((n) => [n.num, n.label, n.href]), [
    ["01", "Home", "/#home"], ["02", "About me", "/#about"], ["03", "Works", "/#works"], ["04", "Contact", "/#contact"],
  ]);
});

test("프로젝트 두 개와 돌아가기 주소", () => {
  assert.deepEqual(works.map((w) => w.slug), ["pace", "arda"]);
  assert.deepEqual(works.map((w) => w.chapterId), ["works", "arda"]);
  assert.deepEqual(works.map((w) => w.detail.backHref), ["/#works", "/#arda"]);
  assert.deepEqual(works.map((w) => w.detail.sibling.slug), ["arda", "pace"]);
  assert.equal(getWork("pace")?.title, "Pace");
  assert.equal(getWork("arda")?.title, "Arda ATS");
  assert.equal(getWork("nope"), undefined);
});

test("사진 10장이 public 에 있다", () => {
  const imgs = [hero.photo, about.photo, ...works.flatMap((w) => [w.cover, ...w.detail.gallery])];
  assert.equal(imgs.length, 10);
  for (const i of imgs) {
    assert.ok(existsSync(new URL(`../public${i.src}`, import.meta.url)), i.src);
    assert.ok(i.alt && i.width > 0 && i.height > 0, i.src);
  }
});

test("확정 문구", () => {
  assert.equal(site.lastUpdated, "2026.12");
  assert.equal(hero.signature.text, "Minah Kim");
  assert.ok(hero.signature.left > 0 && hero.signature.left < 100);
  assert.ok(hero.signature.top > 0 && hero.signature.top < 100);
  const award = works[1].facts.find((f) => f.term === "수상");
  assert.equal(text(award.desc), "원티드 AI Championship 2026 인기상 · 1,389팀 중 TOP 20");
  assert.deepEqual(award.desc.filter((p) => typeof p !== "string"), [{ strong: "인기상" }]);
});

test("글씨 색은 검정 또는 흰색만", () => {
  const ok = new Set(["#000", "#000000", "#fff", "#ffffff", "var(--ink)", "var(--paper)", "inherit", "currentcolor", "transparent"]);
  for (const f of [...walk("app", ".css"), ...walk("components", ".tsx")]) {
    for (const m of readFileSync(f, "utf8").matchAll(/(?<![\w-])color\s*:\s*["']?([^;"'}\n!]+)/gi)) {
      assert.ok(ok.has(m[1].trim().toLowerCase()), `${f} → color: ${m[1]}`);
    }
  }
});

test("한글은 단어 단위로 줄바꿈", () => {
  assert.match(allCss(), /word-break\s*:\s*keep-all/);
});

test("chapterAt", () => {
  const r = [{ id: "a", top: 0, bottom: 100 }, { id: "b", top: 100, bottom: 200 }];
  assert.equal(chapterAt(r, 0), "a");
  assert.equal(chapterAt(r, 99.5), "a");
  assert.equal(chapterAt(r, 100), "b");
  assert.equal(chapterAt(r, -5), "a");
  assert.equal(chapterAt(r, 500), "b");
  assert.equal(chapterAt([], 10), null);
});

test("덱 조건과 배율이 CSS 와 같다", () => {
  const css = allCss().replace(/\s+/g, "");
  assert.ok(css.includes("@media" + DECK_QUERY.replace(/\s+/g, "")), "DECK_QUERY 미디어쿼리");
  assert.ok(css.includes("font-size:min(calc(100vw*16/1512),calc(100vh*16/860))"), "기준 화면 배율");
});

test("덱 밖에 포커스가 있을 때 넘겨 줄 키", () => {
  assert.equal(deckKeyAction("PageDown"), "next");
  assert.equal(deckKeyAction("ArrowDown"), "next");
  assert.equal(deckKeyAction("PageUp"), "prev");
  assert.equal(deckKeyAction("ArrowUp"), "prev");
  assert.equal(deckKeyAction("Home"), "first");
  assert.equal(deckKeyAction("End"), "last");
  // Space·Enter 는 버튼·링크를 누르는 키라 넘기지 않는다
  assert.equal(deckKeyAction(" "), null);
  assert.equal(deckKeyAction("Enter"), null);
  assert.equal(deckKeyAction("Tab"), null);
});

test("덱이 꺼진 화면에서 맨 위 스냅은 머리 띠(햄버거가 가려지지 않게)", () => {
  const css = allCss().replace(/\s+/g, "");
  assert.ok(css.includes(".js:not(.js-deck).site-header{scroll-snap-align:start;}"), "머리 띠가 맨 위 스냅 점");
  assert.ok(css.includes(".js:not(.js-deck)#home{scroll-snap-align:none;}"), "첫 장은 스냅 점에서 뺌");
});

test("상세 내용 모양", () => {
  const [pace, arda] = works;
  assert.equal(pace.detail.body.kind, "features");
  assert.equal(pace.detail.body.items.length, 5);
  assert.equal(pace.detail.overview.audiences.length, 3);
  assert.equal(arda.detail.body.kind, "role");
  assert.deepEqual(arda.detail.body.tracks.map((t) => t.tag), ["WEB · REACT", "APP · FLUTTER"]);
  assert.ok(arda.detail.award && !pace.detail.award);
  assert.deepEqual(works.map((w) => w.detail.numbers.length), [3, 3]);
  assert.deepEqual(works.map((w) => w.detail.devlog.posts.length), [4, 2]);
  assert.deepEqual(works.map((w) => w.detail.sibling.label), ["Next project", "Previous project"]);
  for (const w of works) for (const p of w.detail.devlog.posts) assert.match(p.href, /^https:\/\/dev\.minahdev\.cloud\//);
});

test("메인을 떠날 때 지금 장을 주소에 남긴다(뒤로 가기로 그 장에 돌아오게)", () => {
  const here = "https://minahdev.cloud/";
  assert.equal(hashToRemember("works", "https://minahdev.cloud/works/pace", here), "#works");
  assert.equal(hashToRemember("arda", "https://minahdev.cloud/works/arda", "https://minahdev.cloud/#works"), "#arda");
  // 같은 페이지 안의 장 링크는 브라우저가 해시를 바꾸므로 건드리지 않는다
  assert.equal(hashToRemember("about", "https://minahdev.cloud/#contact", here), null);
  // 바깥 사이트
  assert.equal(hashToRemember("works", "https://github.com/minahdev", here), null);
  // 이미 같은 해시
  assert.equal(hashToRemember("works", "https://minahdev.cloud/works/pace", "https://minahdev.cloud/#works"), null);
  assert.equal(hashToRemember(null, "https://minahdev.cloud/works/pace", here), null);
});

/** css 안에서 prelude(예: "@media(prefers-reduced-motion:no-preference)") 로 시작하는 블록들의 [시작, 끝] */
function blockRanges(css, prelude) {
  const ranges = [];
  let from = 0;
  for (;;) {
    const at = css.indexOf(prelude + "{", from);
    if (at < 0) return ranges;
    let depth = 0;
    let i = at + prelude.length;
    for (; i < css.length; i++) {
      if (css[i] === "{") depth++;
      else if (css[i] === "}" && --depth === 0) break;
    }
    ranges.push([at, i]);
    from = i;
  }
}

test("등장 효과: 동작 줄이기를 켠 사람에게는 움직이지 않는다", () => {
  // 주석은 규칙이 아니므로 빼고 본다
  const css = allCss().replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, "");
  const safe = blockRanges(css, "@media(prefers-reduced-motion:no-preference)");
  const uses = [...css.matchAll(/\[data-enter/g)].map((m) => m.index);
  assert.ok(uses.length > 0, "등장 효과 규칙이 있다");
  for (const at of uses) {
    assert.ok(safe.some(([s, e]) => at > s && at < e), `동작 줄이기 블록 밖에 [data-enter 규칙: …${css.slice(at - 40, at + 40)}…`);
  }
});

test("등장 효과: 스크립트가 붙지 못해도 4초 뒤에는 그냥 보인다", () => {
  const css = allCss().replace(/\s+/g, "");
  assert.ok(css.includes("html.js:not(.enter-live)[data-enter]:not([data-entered]){animation:enter-failsafe0s4sforwards;}"), "안전장치 규칙");
  assert.ok(css.includes("@keyframesenter-failsafe{to{opacity:1;transform:none;}}"), "안전장치 키프레임");
});

test("이메일은 화면 너비에 맞춰 한 줄로, 넘치면 @ 앞에서만 줄바꿈", () => {
  const css = allCss().replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, "");
  // 덱에서 Contact 는 내용 너비로 잡히는 상자라, 크기 가두기(container-type)를 걸면 제목이 두 줄로 눌린다
  assert.doesNotMatch(css, /\.contact[\w-]*\{[^}]*container-type/);
  // 데스크톱·휴대폰 둘 다: 고정 크기와 "화면 너비 − 양옆 여백"에 비례한 크기 중 작은 쪽
  const sizes = [...css.matchAll(/\.contact-email\{[^}]*font-size:([^;}]+)/g)].map((m) => m[1]);
  assert.equal(sizes.length, 2, `데스크톱·휴대폰 규칙 두 개: ${sizes}`);
  for (const s of sizes) assert.match(s, /^min\([\d.]+rem,calc\(\(100vw-2\*var\(--wrap-pad\)\)\*\.\d+\)\)$/);
  assert.ok(!css.includes(".contact-title,.contact-email{"), "휴대폰에서 이메일을 제목과 같은 고정 크기로 묶지 않는다");
  // 그래도 넘치면 @ 앞에서 끊긴다
  const tsx = readFileSync("components/home/Contact.tsx", "utf8");
  assert.match(tsx, /<wbr\s*\/>/);
});

test("탭 아이콘은 서명 M — 검정·흰색만, 아이폰·옛 브라우저용 그림도 있다", () => {
  const svg = readFileSync("app/icon.svg", "utf8");
  const colors = new Set([...svg.matchAll(/#[0-9a-f]{3,8}\b/gi)].map((m) => m[0].toLowerCase()));
  assert.deepEqual([...colors].sort(), ["#0b0b0b", "#fff"], `아이콘 색: ${[...colors]}`);
  assert.doesNotMatch(svg, /<text|gradient/i, "글자는 도형으로(웹 글꼴 없이도 같은 모양), 그라데이션 없음");
  // 아이폰 홈 화면: 180×180 PNG
  const apple = readFileSync("app/apple-icon.png");
  assert.equal(apple.toString("latin1", 1, 4), "PNG");
  assert.deepEqual([apple.readUInt32BE(16), apple.readUInt32BE(20)], [180, 180]);
  // SVG 아이콘을 못 쓰는 브라우저용 favicon.ico: 16·32 PNG 두 장
  const ico = readFileSync("app/favicon.ico");
  assert.deepEqual([ico.readUInt16LE(0), ico.readUInt16LE(2), ico.readUInt16LE(4)], [0, 1, 2]);
  assert.deepEqual([ico[6], ico[22]], [16, 32]);
});

test("Timeline: 지금 하는 일이 맨 위, 나머지는 시작한 때가 늦은 순 — AX Academy 960시간 과정 포함", () => {
  assert.deepEqual(timeline.items.map((i) => [i.period, i.title]), [
    ["2026.06 – 현재", "Pace · 1인 개발"],
    ["2026.08 – 2026.10", "Team Seuk · Arda ATS 프론트엔드 · 앱"],
    ["2026.04 – 2026.10", "IBM × Red Hat · AX Academy"],
    ["2022.03 – 2026.02", "전주대학교 · 스마트미디어학과"],
  ]);
  assert.equal(timeline.items[2].desc, "K-디지털 트레이닝 · AI Transformation 과정 960시간");
  assert.deepEqual(timeline.items.map((i) => Boolean(i.now)), [true, false, false, false]);
});
