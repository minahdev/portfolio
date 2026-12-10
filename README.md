# portfolio

`minahdev.cloud` 에 올라가는 1인 포트폴리오 사이트. Next.js 16(App Router) + TypeScript + Tailwind 4, Vercel 배포.

디자인은 "라이트 에디토리얼" 시안을 그대로 옮긴 것이다. 시안 사본이 `docs/design/light-editorial/` 에 있다
(`Main.dc.html` 메인, `Pace.dc.html`·`Arda.dc.html` 상세). 색·간격은 시안이 기준이고, 치수는 시안 px ÷ 16 = rem 이다.

## 내용 고치기

- **글·경력·스킬·프로젝트·링크** → `lib/content.ts` 한 파일. 메인과 상세 페이지가 모두 여기서 읽는다.
- 프로젝트 하나 = `works` 배열의 항목 하나. 메인의 한 장과 상세 페이지 `/works/<slug>` 가 함께 생긴다.
  새 프로젝트를 넣을 때는 `WorkSlug`·`ChapterId`·`chapters`(장 목록)에도 이름을 더한다.
- 글씨 색은 **검정(밝은 바탕) 또는 흰색(검은 띠)만** 쓴다. 회색 글씨는 `npm test` 가 막는다.
- 한글 제목은 명조(Noto Serif KR), 한글은 단어 단위로 줄바꿈(`word-break: keep-all`).

## 사진

`public/images/` 에 있다. **같은 이름의 파일로 바꿔 끼우면 끝**이다(크기가 다르면 `lib/content.ts` 의 `width`·`height` 만 고친다).

| 파일 | 자리 | 상태 |
| --- | --- | --- |
| `profile.png` | ① 프로필 (투명 배경 누끼, CSS 로 흑백) | 확정 |
| `about-working.jpg` | ② 작업 사진 (CSS 로 흑백) | 예시 |
| `pace-cover.jpg`, `arda-cover.jpg` | Works 장 사진 + 상세 대표 화면 | 예시 |
| `pace-home.jpg`, `pace-ai.jpg`, `pace-train.jpg` | Pace 기능 화면 3장 | 예시 |
| `arda-kanban.jpg`, `arda-interview.jpg`, `arda-applicant.jpg` | Arda 맡은 일 화면 3장 | 예시 |

## 구조

```
app/layout.tsx            서체(next/font), 메타, 첫 페인트 전에 .js / .js-deck 을 붙이는 부트 스크립트
app/page.tsx              메인 — 장 6개(① Home ② About ③ 경력·스킬 ④ Pace ⑤ Arda ⑥ Contact)
app/works/[slug]/page.tsx 상세 — works 에 있는 두 개만 빌드 때 미리 만든다(없는 주소는 404)
app/sitemap.ts            메인 + 상세 주소
app/styles/base.css       색·서체 토큰, 머리 띠, 전체 화면 메뉴, 격자선
app/styles/home.css       메인 장들
app/styles/deck.css       한 화면씩 넘기기(덱)와 화면 배율
app/styles/detail.css     상세 페이지
app/styles/enter.css      등장 효과(장마다 처음 한 번 양옆에서 들어와 맞춰짐)
components/home/          메인 장별 마크업
components/detail/        상세 페이지 마크업
components/MenuButton.tsx 햄버거 + 전체 화면 메뉴(<dialog>)
components/SiteBehaviors.tsx  메인에서 덱 동작을 붙이는 클라이언트 컴포넌트
lib/content.ts            콘텐츠 데이터
lib/site-behaviors.ts     덱 켜고 끄기, 머리 띠 색·내비 굵기 따라가기, 키보드 넘기기
lib/deck-query.ts         덱이 켜지는 화면 조건
lib/chapter-at.ts         지금 보이는 장 고르기
lib/deck-keys.ts          덱 밖에 포커스가 있을 때 넘겨 줄 키
lib/chapter-enter.ts      등장 효과를 언제 틀지(처음 화면에 들어올 때 한 번)
tests/site.test.mjs       검사(node:test) — 콘텐츠 모양, 사진 파일, 글씨 색, 덱 조건
```

## 명령

```bash
npm run dev          # 개발 서버
npm test             # 검사 (node:test, 설치 없이 Node 24 로 .ts 를 바로 읽는다)
npm run build        # 프로덕션 빌드
npm run lint         # eslint
npx tsc --noEmit     # 타입만 따로
```

## 덱(한 화면씩 넘기기)

- 메인은 **992×600 이상**에서 장 하나가 한 화면이고, 휠·PageDown·Space·↑↓ 로 한 장씩 넘어간다(CSS scroll snap).
  휴대폰·태블릿·낮은 창에서는 꺼지고 평소처럼 세로로 스크롤한다. 상세 페이지는 항상 그냥 스크롤한다.
- 덱이 켜지는 화면에서는 **기준 화면(맥북 14" 크롬 전체 창, 1512×860)의 모습을 어느 모니터에서나 같은 비율로** 보여 준다.
  모든 치수가 rem 이라 `html` 글자 크기(기준 화면에서 16px)가 곧 배율이다. 폭·높이 중 빠듯한 쪽에 맞춘다.
- 조건이나 기준 화면을 바꾸려면 두 곳을 같이 고친다(`npm test` 가 둘이 같은지 본다):
  - `lib/deck-query.ts` 의 `DECK_QUERY` 와 `app/styles/deck.css` 의 `@media` 조건
  - `app/styles/deck.css` 의 `font-size:min(calc(100vw * 16 / 1512), calc(100vh * 16 / 860))` — 1512·860 이 기준 화면
- 새 CSS 는 px 대신 rem(시안 px ÷ 16)으로 쓴다. px 로 적으면 그 요소만 배율을 따라가지 않는다.
- 장 내용이 한 화면보다 길어지면 그 장만 자동으로 길게 풀린다(`is-tall`).
- `/pace` 는 `https://pace.minahdev.cloud` 로 보낸다(`next.config.ts`).

## 등장 효과

- 메인의 장마다 **처음 보일 때 한 번**, 왼쪽 부분은 왼쪽에서·오른쪽 부분은 오른쪽에서 들어와 제자리에 맞춰진다. 다시 보면 가만히 있다.
- 움직일 부분에 `data-enter="left"` 또는 `data-enter="right"` 를 붙이면 된다(화면에 보이는 쪽 기준).
- 기기에서 "동작 줄이기"를 켠 사람에게는 움직이지 않는다. 스크립트가 붙지 못해도 4초 뒤에는 그냥 보인다(둘 다 `npm test` 가 확인).
- 속도는 `app/styles/enter.css` 의 `transition` 한 줄(지금 1.2초)에서 바꾼다.

## 탭 아이콘

- 첫 화면 서명 글꼴(Herr Von Muellerhoff)의 M 을 도형으로 바꾼 것이다. 탭 아이콘은 웹 글꼴을 못 불러오므로 글자가 아니라 윤곽으로 넣었다.
- `app/icon.svg`(탭), `app/favicon.ico`(SVG 아이콘을 못 쓰는 브라우저용 16·32px), `app/apple-icon.png`(아이폰 홈 화면 180px). Next.js 가 `<head>` 에 알아서 연결한다.
- 16px 탭에서도 보이게 획을 원래 글꼴보다 조금 두껍게 했다.
