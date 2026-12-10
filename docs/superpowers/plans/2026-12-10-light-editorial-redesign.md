# 라이트 에디토리얼 리디자인 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** minahdev.cloud 를 다크 덱 디자인에서 확정 시안(라이트 에디토리얼)으로 바꾼다 — 메인은 한 화면씩 넘기는 덱 6장, 상세 페이지 `/works/pace`, `/works/arda`.

**Architecture:** 글·사진 경로는 전부 `lib/content.ts` 한 곳에. 화면은 서버 컴포넌트로 그리고, 브라우저 동작은 두 개뿐이다 — 메인의 덱(`lib/site-behaviors.ts`, 지금 사이트의 덱 방식을 줄여서 재사용)과 햄버거 메뉴(`<dialog>`). 덱은 CSS 스크롤 스냅 + `html` 글자 크기 배율로 만들고 휠을 가로채지 않는다.

**Tech Stack:** Next.js 16.3.5 (App Router), React 19.2.8, TypeScript, Tailwind 4(프리플라이트만 쓰고 나머지는 평범한 CSS), next/font/google, next/image, Node 24 내장 테스트 러너(`node --test`).

**Spec:** `docs/superpowers/specs/2026-12-10-light-editorial-redesign-design.md`
**시안(문구·치수의 원본):** `docs/design/light-editorial/Main.dc.html`, `Pace.dc.html`, `Arda.dc.html`

## Global Constraints

- 글씨 색은 `#000`(밝은 바탕) 또는 `#fff`(검은 바탕)만. 회색 글씨 금지, 투명도(`opacity`·`rgba`)로 흐린 글씨도 금지. 위계는 크기·굵기로. 선·테두리·면은 회색 가능: 격자선 `#ececec`, 사진 테두리 `#e5e5e5`, 검은 띠 `#0b0b0b`, About 사진 뒤 면 `#262626`.
- 한글은 단어 단위 줄바꿈: `word-break: keep-all`.
- 한글 제목과 About 세 문장은 Noto Serif KR 700(명조). 영문 제목·숫자·인사말은 Playfair Display, 본문은 DM Sans + Noto Sans KR, 서명은 Herr Von Muellerhoff.
- 문구·숫자·링크는 시안 파일의 글자 그대로 옮긴다. 새로 짓지 않는다. 유일한 예외: 꼬리말 `LAST UPDATED 2026.12`.
- CSS 치수는 rem = 시안 px ÷ 16.
- 덱 조건 `(min-width: 992px) and (min-height: 600px)`, 기준 화면 1512×860, 배율 `html{font-size:min(calc(100vw * 16 / 1512), calc(100vh * 16 / 860))}`.
- npm 패키지를 새로 들이지 않는다.
- `lib/content.ts` 는 import 가 없고 지울 수 있는 TS 문법(type·interface·`as const`·`satisfies`)만 쓴다 — Node 테스트가 이 파일을 직접 읽는다.
- Next 16: 페이지 `params` 는 Promise 다(`PageProps<'/works/[slug]'>`, `await props.params`). next/image 의 `quality` 는 기본 75 말고는 쓰지 않는다(16부터 허용값이 `[75]`).
- 브랜치 `redesign/light-editorial` 에서만 작업. 작업마다 커밋, **push 금지**. 커밋 메시지는 저장소 관례(`feat: …` 한국어) + 마지막 줄 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- `AGENTS.md` 의 Next.js 블록은 건드리지 않는다(`next dev` 가 다시 쓴다).

## Review Focus

1. 넓은 화면에서 상세 페이지를 바로 열거나 메인에서 눌러 들어가도 상세 페이지가 평범하게 스크롤되어야 한다 — 메인의 화면 고정(`overflow:hidden`)이 새면 안 된다. → Task 3 Step 8, Task 5 Step 7
2. 상세의 "← 전체 작업으로"(`/#arda`)를 누르면 덱 화면에서 Home 이 아니라 Arda 장에 도착해야 한다. → Task 3 Step 8, Task 5 Step 7
3. 창 크기를 992px·600px 경계 너머로 바꾸면(창 줄이기, 태블릿 회전) 덱이 켜지고 꺼지며, 스크롤이 막힌 채로 남지 않아야 한다. → Task 3 Step 8
4. 한글 서체가 늦게 와서 장 높이가 바뀌어도 잘리는 장이 생기지 않아야 한다 — 서체 로드 뒤 다시 잰다. → Task 3 Step 8
5. 마우스 없이: 페이지를 열자마자 ↓·PageDown·Space 로 한 장씩 넘어가고, 메뉴는 Esc 로 닫히며 포커스가 햄버거 버튼으로 돌아와야 한다. → Task 3 Step 8, Task 4 Step 4

## 파일 구조

| 파일 | 맡는 일 |
| --- | --- |
| `lib/content.ts` | 모든 문구·링크·사진 경로와 그 타입 (다시 씀) |
| `lib/deck-query.ts` | `DECK_QUERY` 하나 (layout·behaviors·테스트가 같이 씀) |
| `lib/chapter-at.ts` | y 좌표 → 장 id 순수 함수 (테스트 가능) |
| `lib/site-behaviors.ts` | 메인 덱: 켜기/끄기, `is-tall`, 지금 장 추적(머리 띠 색·내비 굵게), 해시 도착, 포커스 (다시 씀) |
| `components/SiteBehaviors.tsx` | 위 함수를 마운트/정리하는 클라이언트 컴포넌트 (다시 씀) |
| `components/SiteHeader.tsx` | 머리 띠: 햄버거 + 내비 01–04 (다시 씀) |
| `components/MenuButton.tsx` | 햄버거 버튼 + `<dialog>` 전체 화면 메뉴 (클라이언트) |
| `components/GridLines.tsx` | 6칸 세로 격자선 |
| `components/RichText.tsx` | `Rich` 문구(일부 굵게) 렌더 |
| `components/home/*.tsx` | 메인 장: `Hero`, `About`, `TimelineSkills`, `WorkChapter`, `Contact` |
| `components/detail/WorkDetail.tsx` | 상세 페이지 본문 전체 (안에서 나누는 것은 구현자 판단) |
| `app/page.tsx` | 메인: 머리 띠 + `.deck#deck` 안에 장 6개 |
| `app/works/[slug]/page.tsx` | 상세 라우트 |
| `app/layout.tsx` | 서체, 메타데이터, 첫 페인트 전 부트 스크립트 |
| `app/globals.css` | `@import "tailwindcss"` + 아래 4개 import |
| `app/styles/base.css` · `home.css` · `deck.css` · `detail.css` | 토큰·리셋·머리 띠·격자·메뉴 / 메인 장 / 덱 / 상세 |
| `app/sitemap.ts` | 상세 주소 2개 추가 |
| `public/images/*` | 사진 10장 |
| `tests/site.test.mjs` | 콘텐츠·CSS 규칙·덱 조건·`chapterAt` 테스트 |

지우는 파일: `components/{About,Chrome,Contact,Hero,Skills,Works,art,icons}.tsx` 와 옛 `SiteHeader`·`SiteBehaviors`·`lib/site-behaviors.ts` 의 내용(같은 이름으로 다시 씀).

---

### Task 1: 콘텐츠·사진·검사 도구

**Files:**
- Create: `lib/deck-query.ts`, `tests/site.test.mjs`, `public/images/*` (`docs/design/light-editorial/images/*` 를 `mv`)
- Rewrite: `lib/content.ts`
- Modify: `package.json`(scripts), `app/layout.tsx`(DECK_QUERY import 경로만), `app/page.tsx`(임시)
- Delete: `components/{About,Chrome,Contact,Hero,SiteBehaviors,SiteHeader,Skills,Works,art,icons}.tsx`, `lib/site-behaviors.ts`

**Interfaces:**
- Produces (`lib/content.ts`):

```ts
export type Rich = (string | { strong: string })[];
export interface Img { src: `/images/${string}`; alt: string; width: number; height: number }
export interface LinkItem { label: string; href: string }
export type NavKey = "home" | "about" | "works" | "contact";
export type ChapterId = "home" | "about" | "timeline" | "works" | "arda" | "contact";
export type WorkSlug = "pace" | "arda";

export const site: { name: "김민아"; nameEn: "Minah Kim"; role: string; url: string; description: string; copyrightYear: 2026; lastUpdated: "2026.12" };
export const links: { email: string; github: LinkItem };
export const nav: { key: NavKey; num: string; label: string; href: `/#${NavKey}` }[];
export const chapters: { id: ChapterId; nav: NavKey; tone: "light" | "dark" }[];
export const hero: { greeting: string; titleLines: string[]; intro: Rich; cta: LinkItem; github: LinkItem;
  photo: Img; signature: { text: "Minah Kim"; left: number; top: number /* 사진 상자에 대한 % */ }; scrollHint: string };
export const about: { num: string; title: string; statements: string[]; photo: Img; stats: { value: string; unit: string; label: string }[] };
export const timeline: { title: string; items: { period: string; title: string; now?: boolean; desc: string }[] };
export const skills: { title: string; groups: { num: string; label: string; items: string[] }[] };
export const worksIntro: { num: string; eyebrow: string; titleLines: string[]; description: string };
export interface Work {
  slug: WorkSlug; chapterId: "works" | "arda"; num: string; kind: string; period: string;
  title: string; tagline: string; summary: string; photoLabel: string;
  facts: { term: string; desc: Rich }[];      // 메인 줄의 역할·스택(·수상)
  links: LinkItem[];                          // 메인 줄의 바깥 링크(↗)
  cover: Img;
  detail: WorkDetail;
}
export interface WorkDetail {
  backHref: "/#works" | "/#arda";
  award?: Rich;
  meta: { term: string; lines: (string | LinkItem)[] }[];          // 역할·기간·플랫폼·링크
  overview: { paragraphs: string[]; audiences?: { term: string; desc: string }[] };
  numbers: { value: string; unit: string; lines: string[] }[];
  quote: { text: string; source: string };
  body:
    | { kind: "features"; eyebrow: "Features"; title: "주요 기능"; items: { title: string; desc: string }[] }
    | { kind: "role"; eyebrow: "My role"; title: "맡은 일"; tracks: { tag: string; title: string; items: string[] }[] };
  gallery: Img[];
  stack: { term: string; desc: string }[];
  devlog: { intro: string; posts: { date: string; title: string; desc: string; href: string }[]; links: LinkItem[] };
  sibling: { label: "Next project" | "Previous project"; slug: WorkSlug };
}
export const works: Work[];
export function getWork(slug: string): Work | undefined;
export const contact: { num: string; eyebrow: string; title: string; description: string };
export const footer: { note: string; stamp: string; toTop: LinkItem };
```

- Produces (`lib/deck-query.ts`): `export const DECK_QUERY = "(min-width: 992px) and (min-height: 600px)";`
- Produces: `npm test` = `node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test tests/*.test.mjs` (Node 24 가 .ts 를 바로 읽는다. package.json 에 "type" 이 없어서 나는 경고만 끈다)

- [ ] **Step 1: 설계·계획 문서를 먼저 커밋**

```bash
git add docs/superpowers docs/design/light-editorial/*.dc.html
git commit -m "docs: 라이트 에디토리얼 리디자인 설계·계획과 시안 사본"
```

- [ ] **Step 2: 실패하는 콘텐츠 테스트 쓰기** — `tests/site.test.mjs`

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { site, nav, chapters, hero, about, works, getWork } from "../lib/content.ts";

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
```

`package.json` scripts 에 `"test": "node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test tests/*.test.mjs"` 추가.

- [ ] **Step 3: 실패 확인** — `npm test` → FAIL (`chapters`·`getWork` 가 없거나 값이 다름)

- [ ] **Step 4: 사진 옮기기** — `mkdir -p public/images && mv docs/design/light-editorial/images/* public/images/ && rmdir docs/design/light-editorial/images`. 파일과 크기(px):

| 파일 | 크기 | 자리 |
| --- | --- | --- |
| `profile.png` | 913×1050 | hero.photo |
| `about-working.jpg` | 860×860 | about.photo |
| `pace-cover.jpg`, `arda-cover.jpg` | 2000×989 | 각 cover |
| `pace-home.jpg` 595×744, `pace-ai.jpg` 800×1001, `pace-train.jpg` 800×1001 | | Pace gallery 순서대로 |
| `arda-kanban.jpg` 680×850, `arda-interview.jpg` 800×1000, `arda-applicant.jpg` 800×1001 | | Arda gallery 순서대로 |

alt 는 시안의 alt 그대로.

- [ ] **Step 5: `lib/content.ts` 다시 쓰기** — 위 Interfaces 그대로. 값은 시안에서 글자 그대로: 메인 문구는 `Main.dc.html`, `detail` 은 `Pace.dc.html`·`Arda.dc.html`. 결정 몇 가지:
  - `hero.signature` = `{ left: 23.5, top: 80.8 }` (시안 px 122·483 ÷ 사진 상자 520×598). Task 2 에서 눈으로 맞춰 고칠 수 있다.
  - `hero.cta.href` 는 `"#works"`, `footer.toTop.href` 는 `"#home"` (같은 페이지 안).
  - `links.email`·`links.github` 는 지금 파일의 값 유지. `site.description` 도 유지.
  - 시안의 `<br>` 줄바꿈은 `titleLines`·`lines` 배열로 나눈다.
  - `getWork` 는 `works.find`.

- [ ] **Step 6: 옛 화면 걷어내기** — 위 Delete 목록 삭제. `lib/deck-query.ts` 만들고 `app/layout.tsx` 가 거기서 `DECK_QUERY` 를 가져오게 고친다. `app/page.tsx` 는 Task 2 전까지 임시로 `<main id="main"><h1>{site.name}</h1></main>` 만. `npx tsc --noEmit` 이 가리키는 남은 참조(예: `app/sitemap.ts`)를 새 export 로 고친다.

- [ ] **Step 7: 확인** — `npm test` → 4개 PASS. `npx tsc --noEmit`, `npm run lint`, `npm run build` → 오류 없음.

- [ ] **Step 8: 커밋**

```bash
git add -A lib components app public tests package.json
git commit -m "feat: 새 시안 기준 콘텐츠 구조와 사진, 검사 테스트"
```

---

### Task 2: 메인 페이지 6장 (평범한 스크롤 상태)

**Files:**
- Modify: `app/layout.tsx`, `app/globals.css`, `app/page.tsx`
- Create: `app/styles/base.css`, `app/styles/home.css`, `components/SiteHeader.tsx`, `components/MenuButton.tsx`(Task 4 전까지 버튼만), `components/GridLines.tsx`, `components/RichText.tsx`, `components/home/{Hero,About,TimelineSkills,WorkChapter,Contact}.tsx`, `.claude/launch.json`(로컬 전용, 커밋 안 함)
- Test: `tests/site.test.mjs`

**Interfaces:**
- Consumes: Task 1 의 `lib/content.ts` export 전부.
- Produces:
  - `SiteHeader({ current }: { current: NavKey })` — `<header class="site-header" data-tone="light">`, 내비 링크는 `<a class="site-nav-link" data-nav={key} aria-current={key === current ? "true" : undefined}>`. 지금 장 표시는 `[aria-current="true"]` 를 굵게.
  - 장 마크업: `<section id={chapter.id} class="chapter" data-tone="light|dark" data-nav={navKey}>`. 메인 `app/page.tsx` 는 `<SiteHeader current="home" />` 다음에 `<div class="deck" id="deck"><main id="main">…장 6개…</main></div>`.
  - `WorkChapter({ work, intro }: { work: Work; intro?: typeof worksIntro })` — Pace 장만 `intro` 를 받는다.
  - `RichText({ value }: { value: Rich })` — 문자열은 그대로, `{strong}` 은 `<strong>`.
  - CSS 변수: `--ink:#000; --paper:#fff; --band:#0b0b0b; --line:#ececec; --frame:#e5e5e5; --header-h` 와 서체 변수 `--font-playfair`, `--font-dm-sans`, `--font-noto-sans-kr`, `--font-noto-serif-kr`, `--font-signature`.

- [ ] **Step 1: 실패하는 CSS 규칙 테스트 추가** — `tests/site.test.mjs` 에:

```js
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const walk = (dir, ext) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(dir, e.name), ext) : e.name.endsWith(ext) ? [join(dir, e.name)] : []);
const allCss = () => walk("app", ".css").map((f) => readFileSync(f, "utf8")).join("\n");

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
```

- [ ] **Step 2: 실패 확인** — `npm test` → "글씨 색" FAIL (옛 globals.css 의 `color:var(--muted)` 등).

- [ ] **Step 3: 서체·메타데이터** — `app/layout.tsx`: Space Grotesk·JetBrains Mono·Pretendard CDN(`<link>` 두 줄 포함) 제거. next/font/google 로
  `Playfair_Display({ subsets:["latin"], weight:["400","700"], style:["normal","italic"], variable:"--font-playfair" })`,
  `DM_Sans({ subsets:["latin"], weight:["400","500","700"], variable:"--font-dm-sans" })`,
  `Noto_Sans_KR({ weight:["400","500","700"], variable:"--font-noto-sans-kr", preload:false })`,
  `Noto_Serif_KR({ weight:["400","700"], variable:"--font-noto-serif-kr", preload:false })`,
  `Herr_Von_Muellerhoff({ subsets:["latin"], weight:"400", variable:"--font-signature" })`.
  `viewport` 는 `{ themeColor: "#ffffff", colorScheme: "light" }`. 부트 스크립트는 그대로 둔다(Task 3 에서 고침).

- [ ] **Step 4: 바탕 CSS** — `app/globals.css` 를 `@import "tailwindcss";` + `@import "./styles/base.css";` + `@import "./styles/home.css";` 로. `base.css`: 토큰, 리셋, `body{word-break:keep-all}`, 서체 스택, `.wrap` 6칸 그리드(시안 `.wrap`·`.g6` 치수), 머리 띠(시안 header — 52px 회색 네모 햄버거 + 오른쪽 번호 내비, 860px 이하에서 내비 숨김), 격자선(`position:fixed; inset:0; z-index:0; pointer-events:none`, 860px 이하 숨김), 검은 장은 불투명 `--band` 바탕이라 격자선을 덮는다.

- [ ] **Step 5: 장 컴포넌트와 `home.css`** — 시안 `Main.dc.html` 의 각 섹션 마크업·치수를 그대로 옮긴다(px → rem). 사진은 `next/image`(`width`/`height` 는 content 값, `sizes` 지정, `quality` 생략), 흑백은 CSS `filter:grayscale(1)`. Hero 사진만 `priority`. 서명은 사진 상자 안 `position:absolute; left:{signature.left}%; top:{signature.top}%; color:#fff`. 시안의 860px 휴대폰 규칙(`<helmet>` 안 미디어쿼리)도 옮긴다. 장 순서와 배정:
  ① Hero ② About(dark) ③ TimelineSkills ④ WorkChapter(pace, intro) ⑤ WorkChapter(arda) ⑥ Contact(dark, 꼬리말 포함). 상세 링크는 `next/link` 로 `/works/{slug}`, 바깥 링크는 `target="_blank" rel="noreferrer"`.

- [ ] **Step 6: 테스트 통과 확인** — `npm test` → 전부 PASS. `npx tsc --noEmit`, `npm run lint` → 오류 없음.

- [ ] **Step 7: 브라우저로 시안과 비교** — `.claude/launch.json` 에 `{"version":"0.0.1","configurations":[{"name":"portfolio","runtimeExecutable":"npm","runtimeArgs":["run","dev"],"port":3000}]}` 를 만들고 `preview_start name=portfolio`. 1440×900 에서 각 장을 캔버스 시안(Main 아트보드)과 나란히 놓고 배치·서체·글씨 크기·사진 위치가 같은지, 서명이 코트 위 왼쪽 아래에 있는지 확인. 390×844 에서 한 줄로 쌓이고 가로 스크롤이 없는지(`document.documentElement.scrollWidth === innerWidth` → `true`). 확인 뒤 `resize_window preset=desktop`.

- [ ] **Step 8: 커밋**

```bash
git add app components tests
git commit -m "feat: 라이트 에디토리얼 메인 페이지 6장"
```

---

### Task 3: 한 화면씩 넘기기 (덱)

**Files:**
- Create: `app/styles/deck.css`, `lib/chapter-at.ts`
- Rewrite: `lib/site-behaviors.ts`, `components/SiteBehaviors.tsx`
- Modify: `app/globals.css`(import 추가), `app/layout.tsx`(부트 스크립트), `app/page.tsx`(`<SiteBehaviors />`), `app/styles/home.css`(장마다 한 화면 맞춤 치수)
- Test: `tests/site.test.mjs`

**Interfaces:**
- Consumes: `DECK_QUERY`, 장 마크업(`.chapter[id][data-tone][data-nav]`), `.site-header[data-tone]`, `.site-nav-link[data-nav]`, `.deck#deck`.
- Produces:
  - `chapterAt(rects: ReadonlyArray<{ id: string; top: number; bottom: number }>, y: number): string | null` — `top <= y < bottom` 인 첫 id. 없으면 y 가 첫 장보다 위면 첫 id, 아니면 마지막 id. 빈 배열이면 `null`.
  - `mountSiteBehaviors(): () => void` — 아래 동작을 붙이고, 반환 함수가 전부 되돌린다(`js-deck` 클래스 제거 포함).
  - 덱이 켜졌는지는 `html.js-deck`.

- [ ] **Step 1: 실패하는 테스트 추가**

```js
import { chapterAt } from "../lib/chapter-at.ts";
import { DECK_QUERY } from "../lib/deck-query.ts";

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
```

- [ ] **Step 2: 실패 확인** — `npm test` → 두 테스트 FAIL.

- [ ] **Step 3: `lib/chapter-at.ts` 구현** → `npm test` 에서 chapterAt PASS.

- [ ] **Step 4: `deck.css`** — `git show main:app/globals.css` 의 덱 블록(“덱 — 기본(폴백)…” 주석부터 `.js-deck .panel.is-tall` 까지)을 옮기며 `.panel` → `.chapter` 로 바꾼다: 폴백 `proximity` 스냅, `--deck-ready`, 배율, `--vw`/`--vh` 고정, `.js-deck` 의 `html/body` 높이·`overflow:hidden`, 머리 띠 `position:fixed`(+휠 투과용 `pointer-events` 처리), `.deck` 스크롤 컨테이너·`mandatory`·`is-loose`, `.chapter` `min-height:100%`·`safe center`·`is-tall`. 추가:
  - `.js-deck .site-header[data-tone="dark"]{ background:var(--band); color:#fff; border-color:#262626 }` 와 그 안 햄버거 막대 흰색.
  - `@media (prefers-reduced-motion: reduce){ .js-deck .deck{ scroll-behavior:auto } }`.
  - 옛 블록의 hero·마퀴 전용 치수 규칙은 옮기지 않는다.

- [ ] **Step 5: 부트 스크립트** — `app/layout.tsx` 의 bootScript 를 `location.pathname === "/"` 일 때만 `js-deck` 을 붙이게 고친다(`js` 는 늘 붙임). 그래야 상세 페이지를 바로 열 때 화면이 잠기지 않는다.

- [ ] **Step 6: `lib/site-behaviors.ts` 다시 쓰기** — `git show main:lib/site-behaviors.ts` 에서 `deckApplies`·`contentHeight`·`tallCheck`·`focusDeck`·`deckMode`(미디어쿼리 change + 리사이즈 160ms 디바운스) 를 `.panel`→`.chapter` 로 바꿔 가져온다. 새로 넣는 것:
  - 지금 장 추적(rAF 한 번에): 장들의 `getBoundingClientRect()` 로 rects 를 만들고, 머리 띠 높이의 절반 y 에서 `chapterAt` → 그 장의 `data-tone` 을 `.site-header` 의 `data-tone` 에, 화면 가운데 y 에서 `chapterAt` → 그 장의 `data-nav` 와 같은 `.site-nav-link` 에만 `aria-current="true"`. 덱이 꺼지면 `data-tone="light"`, 내비 표시는 `home` 으로 되돌린다.
  - 해시 도착: 덱이 켜진 직후 `location.hash` 가 장 id 면 그 장을 `scrollIntoView({ block: "start", behavior: "instant" })`.
  - 다시 재기: `resize`, `load`, `document.fonts.ready` 에서 `tallCheck` + 추적 갱신.
  - 진행 바·레일·패럴랙스·리빌·필터·틸트·마그네틱·스포트라이트는 가져오지 않는다.
  `components/SiteBehaviors.tsx` 는 `useEffect(() => mountSiteBehaviors(), [])`. `app/page.tsx` 끝에 `<SiteBehaviors />`.

- [ ] **Step 7: 장마다 한 화면에 맞추기** — 1512×860 에서 `.chapter.is-tall` 이 0개가 될 때까지 `home.css` 의 덱 전용 치수(`.js-deck …`)로 간격부터 줄인다. 글씨 크기는 마지막 수단. ④는 Works 머리 글씨·간격을 줄인다.

- [ ] **Step 8: 브라우저 확인** — `npm test` PASS 후 dev 서버에서 `resize_window` 로 크기를 바꿔 가며 이 식을 실행:

```js
({ deck: document.documentElement.classList.contains("js-deck"),
   fs: getComputedStyle(document.documentElement).fontSize,
   tall: [...document.querySelectorAll(".chapter.is-tall")].map((e) => e.id),
   h: [...document.querySelectorAll(".chapter")].map((e) => Math.round(e.getBoundingClientRect().height)),
   vh: innerHeight })
```

  | 크기 | 기대 |
  | --- | --- |
  | 1512×860 | `deck:true`, `fs:"16px"`, `tall:[]`, `h` 가 전부 860 |
  | 1440×900 · 1920×1080 · 1280×720 | `deck:true`, `tall:[]`, `h` 가 전부 `vh` |
  | 900×1000 · 390×844 | `deck:false`, 평범한 스크롤 |

  이어서 Review Focus 항목들:
  - 1512×860 에서 새로 고친 직후 아무것도 누르지 않고 PageDown → `#deck` 의 `scrollTop` 이 860, Space → 1720, ↑ 로 되돌아감. 휠 한 번에 한 장.
  - About(검은 장)으로 넘기면 `.site-header` 의 `data-tone` 이 `dark`, 내비 02 만 `aria-current="true"`. ③에서 02, ⑤에서 03.
  - `/#arda` 로 새로 열면 ⑤에서 시작.
  - 1512×860 → 900×860 → 1512×860 으로 바꿔도 스크롤이 막히지 않고 덱이 다시 켜짐.
  - DevTools 없이 서체 늦게 오기 재현은 어렵다 — `document.fonts.ready.then` 에서 `tallCheck` 가 불리는지 코드로 확인.
  - `/works/pace` 를 1512×860 에서 바로 열기 → Task 5 전이라 404 여도 `document.documentElement.classList.contains("js-deck") === false`.
  확인 뒤 `resize_window preset=desktop`.

- [ ] **Step 9: 커밋**

```bash
git add app components lib tests
git commit -m "feat: 메인을 한 화면씩 넘기는 덱으로"
```

---

### Task 4: 햄버거 메뉴

**Files:**
- Modify: `components/MenuButton.tsx`, `components/SiteHeader.tsx`, `app/styles/base.css`

**Interfaces:**
- Consumes: `nav`, `works` (상세 링크 2개: `/works/pace` "Pace", `/works/arda` "Arda ATS").
- Produces: `MenuButton()` — `<button aria-controls="site-menu" aria-expanded aria-label="메뉴 열기">` + `<dialog id="site-menu" aria-label="전체 메뉴">`. `showModal()` 로 열고, 닫기 버튼·링크 클릭·Esc(네이티브)로 닫는다. 닫힐 때 포커스는 햄버거 버튼으로.

- [ ] **Step 1: 메뉴 구현** — 검은 바탕(`--band`), 흰 글씨. 큰 Playfair 글씨로 01–04, 그 아래 Works 의 두 상세 링크. 같은 페이지 해시 링크(`/#about` 등)는 `<a>`, 상세는 `next/link`. 열려 있는 동안 뒤 페이지 스크롤은 `dialog::backdrop` + `body:has(dialog[open]){overflow:hidden}` 로 막는다.

- [ ] **Step 2: 검사** — `npm test`(글씨 색 규칙 포함), `npx tsc --noEmit`, `npm run lint` → 통과.

- [ ] **Step 3: 마우스로 확인** — 1512×860: 햄버거 클릭 → `document.getElementById("site-menu").open === true`. "02 About me" 클릭 → 메뉴 닫히고 ② 장 도착. 390×844: 오른쪽 내비가 숨겨져 있고 메뉴로 모든 곳에 갈 수 있음.

- [ ] **Step 4: 키보드로 확인** — Tab 으로 햄버거에 가서 Enter → 메뉴 열림, 포커스가 메뉴 안. Esc → `open === false`, `document.activeElement.getAttribute("aria-controls") === "site-menu"`. 그 뒤 덱에서 PageDown 이 여전히 한 장씩 넘어감.

- [ ] **Step 5: 커밋**

```bash
git add app components
git commit -m "feat: 햄버거 버튼으로 여는 전체 화면 메뉴"
```

---

### Task 5: 상세 페이지 `/works/pace`, `/works/arda`

**Files:**
- Create: `app/works/[slug]/page.tsx`, `components/detail/WorkDetail.tsx`, `app/styles/detail.css`
- Modify: `app/globals.css`(import), `app/sitemap.ts`
- Test: `tests/site.test.mjs`

**Interfaces:**
- Consumes: `getWork`, `works`, `Work`, `WorkDetail`, `SiteHeader`, `GridLines`, `RichText`.
- Produces (`app/works/[slug]/page.tsx`):
  - `export const dynamicParams = false;`
  - `export function generateStaticParams(): { slug: WorkSlug }[]` — `works` 에서.
  - `export async function generateMetadata(props: PageProps<'/works/[slug]'>): Promise<Metadata>` — title `` `${work.title} · ${site.name} 포트폴리오` ``, description `work.tagline`, `openGraph.url` `/works/${slug}`.
  - `export default async function Page(props: PageProps<'/works/[slug]'>)` — 없는 slug 면 `notFound()`.
  - `WorkDetailView({ work }: { work: Work })`.

- [ ] **Step 1: 실패하는 테스트 추가**

```js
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
```

- [ ] **Step 2: 실패 또는 통과 확인** — `npm test`. Task 1 에서 detail 을 시안대로 채웠다면 이미 PASS 다. FAIL 이면 content 를 시안에 맞게 고친다(테스트 값을 고치지 않는다).

- [ ] **Step 3: 라우트와 본문** — 시안 `Pace.dc.html`·`Arda.dc.html` 순서·치수 그대로: 머리 띠(`current="works"`, 고정 아님) → 돌아가기 링크(`detail.backHref`) → 번호·분류 + 큰 제목(128px Playfair) + 한 줄 + (Arda) AWARD 태그 줄 → meta 4칸 → 대표 사진(`cover`, `priority`) → Overview → In numbers(검정) + 인용 → Features 또는 My role + 화면 3장(4:5, `object-position:top`, `#e5e5e5` 테두리) → Stack → Dev log(검정) → 다음/이전 프로젝트(`next/link`) → 꼬리말(돌아가기 링크). 격자선도 깐다. 덱 CSS 는 이 페이지에 영향이 없어야 한다(`#deck` 없음, `js-deck` 없음).

- [ ] **Step 4: sitemap** — 기존 루트 항목에 `works.map(w => ({ url: `${site.url}/works/${w.slug}` }))` 추가.

- [ ] **Step 5: 빌드 확인** — `npm run build` → 라우트 목록에 `/works/[slug]` 와 그 아래 `/works/pace`, `/works/arda` 가 미리 만든 페이지(●)로 나온다. `npm test`, `npx tsc --noEmit`, `npm run lint` 통과.

- [ ] **Step 6: 시안과 비교** — 1440×900 에서 두 페이지를 캔버스 Pace·Arda 아트보드와 나란히 확인. 390×844 에서 가로 스크롤 없음(`scrollWidth === innerWidth`).

- [ ] **Step 7: 오가며 확인 (Review Focus 1·2)** — 1512×860 에서:
  - `/works/arda` 를 새로 열기 → `js-deck` 없음, 마우스 휠로 끝까지 스크롤됨.
  - 메인 ④에서 "프로젝트 자세히 보기" 클릭(클라이언트 이동) → 상세가 스크롤됨, `js-deck` 없음.
  - Arda 상세의 "← 전체 작업으로" 클릭 → 메인 ⑤(Arda 장)에 도착, 덱 켜짐, 휠 한 번에 ⑥으로.
  - Pace 상세의 돌아가기 → ④.
  확인 뒤 `resize_window preset=desktop`.

- [ ] **Step 8: 커밋**

```bash
git add app components tests
git commit -m "feat: Pace·Arda 상세 페이지"
```

---

### Task 6: 마무리 — README 와 전체 점검

**Files:**
- Modify: `README.md`

- [ ] **Step 1: README** — 새 구조(콘텐츠는 `lib/content.ts`, 장 6개, 상세 라우트, 덱 조건과 기준 화면 1512×860 을 바꾸는 법: `lib/deck-query.ts` + `app/styles/deck.css` 의 1512·860), 검사 명령에 `npm test` 추가, 사진 표(설계 문서의 "사진" 표 — 확정/예시 표시, 같은 이름으로 바꿔 끼우면 끝).

- [ ] **Step 2: 전체 검사** — `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build` 전부 오류 없음.

- [ ] **Step 3: 운영 빌드로 한 바퀴** — `npm run start`(백그라운드, 끝나면 그 프로세스만 종료)로 Task 3 Step 8 표와 Task 5 Step 7 을 다시 돈다. 옛 디자인 흔적(보라색, 진행 바, 점 내비, 마퀴)이 없는지 본다.

- [ ] **Step 4: 커밋**

```bash
git add README.md
git commit -m "docs: 새 구조에 맞게 README 갱신"
```
