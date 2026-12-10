/**
 * 사이트 콘텐츠 — 글·링크·사진 경로는 이 파일만 고치면 된다.
 *
 * 문구는 확정 시안(docs/design/light-editorial/*.dc.html)의 글자 그대로다.
 * 없는 사실(성과 수치·회사명 등)을 지어 넣지 않는다.
 *
 * ⚠ 이 파일은 테스트(tests/site.test.mjs)가 Node 로 직접 읽는다.
 *   import 를 넣지 말고, 지울 수 있는 TS 문법(type·interface·as const)만 쓴다.
 *
 * 링크 이름에는 화살표를 붙이지 않는다 — 바깥 링크의 ↗ 와 안쪽 링크의 → 는 화면에서 붙인다.
 */

/** 일부를 굵게 쓰는 문구. 문자열은 그대로, { strong } 은 굵게. */
export type Rich = (string | { strong: string })[];

/** public/ 아래 사진. 같은 이름의 파일로 바꿔 끼우면 끝난다(크기가 달라지면 width·height 도 고친다). */
export interface Img {
  src: `/images/${string}`;
  alt: string;
  width: number;
  height: number;
}

export interface LinkItem {
  label: string;
  href: string;
}

export type NavKey = "home" | "about" | "works" | "contact";
export type ChapterId = "home" | "about" | "timeline" | "works" | "arda" | "contact";
export type WorkSlug = "pace" | "arda";

export const site = {
  name: "김민아",
  nameEn: "Minah Kim",
  role: "풀스택 개발자",
  url: "https://minahdev.cloud",
  description:
    "화면부터 API와 데이터베이스까지, 기능 하나를 끝까지 책임지고 만드는 풀스택 개발자의 포트폴리오.",
  copyrightYear: 2026,
  lastUpdated: "2026.12",
} as const;

export const links: { email: string; github: LinkItem } = {
  email: "minmom7898@gmail.com",
  github: { href: "https://github.com/minahdev", label: "github.com/minahdev" },
};

export const nav: { key: NavKey; num: string; label: string; href: `/#${NavKey}` }[] = [
  { key: "home", num: "01", label: "Home", href: "/#home" },
  { key: "about", num: "02", label: "About me", href: "/#about" },
  { key: "works", num: "03", label: "Works", href: "/#works" },
  { key: "contact", num: "04", label: "Contact", href: "/#contact" },
];

/** 메인의 장(덱에서 한 장 = 한 화면). nav 는 이 장을 볼 때 굵게 표시할 내비 항목. */
export const chapters: { id: ChapterId; nav: NavKey; tone: "light" | "dark" }[] = [
  { id: "home", nav: "home", tone: "light" },
  { id: "about", nav: "about", tone: "dark" },
  { id: "timeline", nav: "about", tone: "light" },
  { id: "works", nav: "works", tone: "light" },
  { id: "arda", nav: "works", tone: "light" },
  { id: "contact", nav: "contact", tone: "dark" },
];

export const hero: {
  greeting: string;
  titleLines: string[];
  intro: Rich;
  cta: LinkItem;
  github: LinkItem;
  photo: Img;
  /** 서명 위치 — 사진 상자에 대한 % */
  signature: { text: "Minah Kim"; left: number; top: number };
  scrollHint: string;
} = {
  greeting: "Hello! I'm Minah Kim",
  titleLines: ["Full-stack", "Developer"],
  intro: ["지금은 1인 개발로 ", { strong: "Pace" }, "를 만들고 운영하고 있습니다"],
  cta: { label: "작업물 보기", href: "#works" },
  github: { label: "GitHub", href: "https://github.com/minahdev" },
  photo: { src: "/images/profile.png", alt: "김민아 프로필 사진", width: 913, height: 1050 },
  signature: { text: "Minah Kim", left: 23.5, top: 80.8 },
  scrollHint: "Scroll down",
};

export const about: {
  num: string;
  title: string;
  statements: string[];
  photo: Img;
  stats: { value: string; unit: string; label: string }[];
} = {
  num: "02",
  title: "About me",
  statements: [
    "좋은 서비스는 화면만으로도, 서버만으로도 만들어지지 않는다고 믿습니다.",
    "헬스케어 서비스를 만들고 싶은 신입 풀스택 개발자입니다.",
    "화면과 서버 사이에서 생기는 문제를 남에게 넘기지 않고 직접 해결하는 편입니다.",
  ],
  // 예시 사진 — 진짜 작업 사진으로 바꿀 것
  photo: { src: "/images/about-working.jpg", alt: "카페에서 노트북으로 작업하는 모습", width: 860, height: 860 },
  stats: [
    { value: "2", unit: "개", label: "배포까지 마친 프로젝트" },
    { value: "1", unit: "개", label: "혼자 운영 중인 서비스" },
    { value: "2", unit: "종", label: "다루는 클라이언트 · 웹과 앱" },
  ],
};

export const timeline: { title: string; items: { period: string; title: string; now?: boolean; desc: string }[] } = {
  title: "Timeline",
  items: [
    {
      period: "2026.06 – 현재",
      title: "Pace · 1인 개발",
      now: true,
      desc: "기분을 남기면 운동을 골라주는 헬스케어 앱을 혼자 기획·개발·운영",
    },
    {
      period: "2026.08 – 2026.10",
      title: "Team Seuk · Arda ATS 프론트엔드 · 앱",
      desc: "AI 채용 관리 시스템의 담당자용 웹(React)과 지원자용 앱(Flutter)",
    },
    {
      period: "2026.04 – 2026.10",
      title: "IBM × Red Hat · AX Academy",
      desc: "K-디지털 트레이닝 · AI Transformation 과정 960시간",
    },
    {
      period: "2022.03 – 2026.02",
      title: "전주대학교 · 스마트미디어학과",
      desc: "헬스 동아리 회장 1년 · 부회장 1년",
    },
  ],
};

export const skills: { title: string; groups: { num: string; label: string; items: string[] }[] } = {
  title: "Skills",
  groups: [
    { num: "01", label: "언어", items: ["TypeScript", "JavaScript", "Python", "Dart", "SQL"] },
    { num: "02", label: "프레임워크", items: ["React", "Next.js", "FastAPI", "Flutter"] },
    { num: "03", label: "도구", items: ["Git", "Docker", "Ollama"] },
    { num: "04", label: "인프라 · 배포", items: ["Vercel", "AWS", "PostgreSQL", "Redis", "Cloudflare"] },
  ],
};

export const worksIntro: { num: string; eyebrow: string; titleLines: string[]; description: string } = {
  num: "03",
  eyebrow: "Works",
  titleLines: ["처음부터 끝까지", "맡아 만든 것들"],
  description:
    "기획부터 배포 후 개선까지 함께한 프로젝트를 골랐습니다. 각 프로젝트에서 맡은 범위와 사용 기술을 확인할 수 있습니다.",
};

export interface WorkDetail {
  /** "← 전체 작업으로"가 가는 곳 — 메인의 이 프로젝트 장 */
  backHref: "/#works" | "/#arda";
  /** 상세 첫 줄의 분류 (메인 줄과 다를 수 있다) */
  kindLabel: string;
  award?: Rich;
  /** 역할·기간·플랫폼·링크. 문자열 한 줄 = 한 줄 */
  meta: { term: string; lines: (string | LinkItem)[] }[];
  overview: { paragraphs: string[]; audiences?: { term: string; desc: string }[] };
  numbers: { value: string; unit: string; lines: string[] }[];
  quote: { text: string; source: string };
  body:
    | { kind: "features"; eyebrow: "Features"; title: "주요 기능"; items: { title: string; desc: string }[] }
    | { kind: "role"; eyebrow: "My role"; title: "맡은 일"; tracks: { tag: string; title: string; items: string[] }[] };
  /** 예시 사진 3장 — 진짜 화면으로 바꿀 것 */
  gallery: Img[];
  stack: { term: string; desc: string }[];
  devlog: { intro: string; posts: { date: string; title: string; desc: string; href: string }[]; links: LinkItem[] };
  sibling: { label: "Next project" | "Previous project"; slug: WorkSlug };
}

export interface Work {
  slug: WorkSlug;
  /** 메인에서 이 프로젝트가 있는 장 */
  chapterId: "works" | "arda";
  num: string;
  kind: string;
  period: string;
  title: string;
  tagline: string;
  /** 메인 줄의 설명 문단 */
  summary: string;
  /** 메인 줄 사진 왼쪽 아래 이름표 */
  photoLabel: string;
  /** 메인 줄의 역할·스택(·수상) */
  facts: { term: string; desc: Rich }[];
  /** 메인 줄의 바깥 링크 */
  links: LinkItem[];
  cover: Img;
  detail: WorkDetail;
}

export const works: Work[] = [
  {
    slug: "pace",
    chapterId: "works",
    num: "01",
    kind: "개인 프로젝트",
    period: "2026.06 – 현재",
    title: "Pace",
    tagline: "기분을 남기면 오늘 운동을 골라주는 퍼스널 트레이닝",
    summary:
      "오늘 하루를 글로 남기면 그에 맞는 운동 루틴을 골라 주는 앱. 화면(Next.js·PWA)부터 API(FastAPI)·DB·소셜 로그인·배포(Docker·Cloudflare 터널)까지 혼자 만들고 운영하고 있습니다.",
    photoLabel: "LIVE · 1인 개발",
    facts: [
      { term: "역할", desc: ["1인 개발 · 기획부터 배포까지"] },
      { term: "스택", desc: ["Next.js · FastAPI · PostgreSQL · Flutter"] },
    ],
    links: [{ label: "사이트 보기", href: "https://pace.minahdev.cloud" }],
    // 예시 사진 — 진짜 화면으로 바꿀 것
    cover: { src: "/images/pace-cover.jpg", alt: "Pace 로그인 화면", width: 2000, height: 989 },
    detail: {
      backHref: "/#works",
      kindLabel: "개인 프로젝트",
      meta: [
        { term: "역할", lines: ["1인 개발", "기획부터 배포까지"] },
        { term: "기간", lines: ["2026.06 – 현재", "운영 중"] },
        { term: "플랫폼", lines: ["웹 (PWA)", "안드로이드 앱", "API 서버"] },
        {
          term: "링크",
          lines: [
            { label: "사이트 보기", href: "https://pace.minahdev.cloud" },
            { label: "개발 로그", href: "https://dev.minahdev.cloud/pace/" },
          ],
        },
      ],
      overview: {
        paragraphs: [
          "Pace는 그날의 기분과 한 줄 일기를 남기면 AI(Google Gemini)가 오늘 할 운동을 하나 골라 주는 퍼스널 트레이닝 서비스입니다. 훈련 일지, 식단, 코치와의 레슨 일정, 운동 커뮤니티를 한곳에서 관리합니다.",
          "웹(Next.js)과 안드로이드 앱(Flutter)이 FastAPI 서버 하나를 함께 쓰고, 바깥에서 서버로 들어오는 문은 Cloudflare Tunnel 하나만 열어 두었습니다. 화면·API·DB·소셜 로그인·배포까지 혼자 만들고 운영합니다.",
        ],
        audiences: [
          { term: "회원", desc: "기분 기록, 오늘의 운동 추천, 훈련 기록, 레슨 일정과 기록, 커뮤니티" },
          { term: "코치", desc: "회원에게 1회용 초대 코드를 주고, 내 회원의 레슨을 관리" },
          { term: "관리자", desc: "코치 신청 심사와 해제, 공지, 초대 코드 발급, 대시보드" },
        ],
      },
      numbers: [
        { value: "0.47", unit: "초", lines: ["Pace AI 첫 글자까지 걸리는 시간", "중앙값 · 원래 6.71초"] },
        { value: "625", unit: "종", lines: ["식단 검색에 쓰는", "칼로리 데이터"] },
        { value: "24,912", unit: "줄", lines: ["WebView 대신 Flutter로", "다시 그린 앱 · 45파일"] },
      ],
      quote: {
        text: "“혼자 만들면 리뷰해 줄 사람이 없다. 무엇을 왜 그렇게 골랐는지 적어두는 것이 나중의 나에게 리뷰가 된다.”",
        source: "— Pace 개발 로그에서",
      },
      body: {
        kind: "features",
        eyebrow: "Features",
        title: "주요 기능",
        items: [
          {
            title: "오늘의 기분",
            desc: "8가지 기분(활기참·평온·피곤·무기력·스트레스·불안·우울·짜증) 중에 고르거나 한 줄을 적습니다. 기분을 고르지 않으면 AI가 글을 읽고 짐작합니다.",
          },
          {
            title: "오늘의 운동 추천 · Pace AI",
            desc: "기분, 일기, 프로필을 보고 오늘의 운동 하나를 추천합니다. Pace AI는 준비·본운동·마무리 카드로 보여 주고, 이어서 대화할 수 있습니다.",
          },
          {
            title: "훈련 기록",
            desc: "운동·몸무게·식단·물·영양제·메모를 날짜별로 저장합니다. 식단은 칼로리 데이터 625종에서 검색합니다.",
          },
          {
            title: "레슨 일정",
            desc: "코치에게 받은 1회용 초대 코드(7일 뒤 만료)로 열립니다. 달력과 레슨 카드로 일정을 보고 글·사진·동영상 기록을 남깁니다.",
          },
          {
            title: "커뮤니티 · 앱 전용 몸 상태 카드",
            desc: "게시글에 사진·동영상을 4개까지 올리고 응원과 댓글을 남깁니다. 앱은 Health Connect와 걸음 센서로 오늘 걸음·수면·심박을 보여 줍니다.",
          },
        ],
      },
      gallery: [
        { src: "/images/pace-home.jpg", alt: "Pace 웹 홈 화면", width: 595, height: 744 },
        { src: "/images/pace-ai.jpg", alt: "Pace AI 화면", width: 800, height: 1001 },
        { src: "/images/pace-train.jpg", alt: "Pace 모바일 훈련 화면", width: 800, height: 1001 },
      ],
      stack: [
        { term: "웹", desc: "Next.js (App Router) · React 19 · TypeScript · Tailwind CSS · PWA" },
        { term: "앱", desc: "Flutter · Health Connect · 카카오·구글 로그인" },
        { term: "백엔드", desc: "Python · FastAPI · SQLAlchemy (async) · Alembic" },
        { term: "데이터", desc: "PostgreSQL + pgvector · Redis" },
        { term: "AI", desc: "Google Gemini · Ollama (맥에서 도는 Qwen)" },
        { term: "인프라", desc: "Docker Compose · Cloudflare Tunnel · Vercel" },
      ],
      devlog: {
        intro: "개발하면서 생긴 문제와 고친 과정을 개발 로그에 하나씩 남기고 있습니다.",
        posts: [
          {
            date: "2026.09.30",
            title: "WebView로 감싸지 않고 다시 그렸다",
            desc: "웹이 이미 돌고 있었지만 센서와 인증 때문에 Flutter로 다시 그렸고, 치수는 웹을 390px 폭에서 실측해 옮겼습니다.",
            href: "https://dev.minahdev.cloud/2026/09/30/native-not-webview/",
          },
          {
            date: "2026.11.27",
            title: "Pace AI를 내 맥의 Qwen으로",
            desc: "채팅 요청을 Cloudflare 터널을 거쳐 맥의 Ollama로 보내고, 닿지 않으면 Gemini가 답합니다. 첫 글자 응답이 6.71초에서 0.47초로 당겨졌습니다.",
            href: "https://dev.minahdev.cloud/2026/11/27/pace-ai-on-my-mac/",
          },
          {
            date: "2026.08.26",
            title: "로그인 응답 시간으로 계정 존재 여부가 샜다",
            desc: "실패 응답의 내용을 같게 맞춘 뒤에도 걸리는 시간이 갈렸습니다. 답뿐 아니라 비용까지 같게 만들었습니다.",
            href: "https://dev.minahdev.cloud/2026/08/26/login-timing-leak/",
          },
          {
            date: "2026.10.01",
            title: "Gemini 챗이 6시간에 11번 실패했다",
            desc: "폴백이 429일 때만 다음 모델로 넘어가서, 모델이 사라질 때 나는 404를 넘기지 못하던 문제를 고쳤습니다.",
            href: "https://dev.minahdev.cloud/2026/10/01/gemini-404-fallback/",
          },
        ],
        links: [{ label: "Pace 개발 로그 전체 보기", href: "https://dev.minahdev.cloud/pace/" }],
      },
      sibling: { label: "Next project", slug: "arda" },
    },
  },
  {
    slug: "arda",
    chapterId: "arda",
    num: "02",
    kind: "팀 프로젝트",
    period: "2026.08 – 2026.10",
    title: "Arda ATS",
    tagline: "AI 에이전트가 옆에 붙는 채용 관리 시스템",
    summary:
      "지원자 검색·서류 심사·AI 면접·일정 조율·메일 발송을 한 화면에서 끝내는 채용 도구. 4인 팀에서 담당자용 웹(React)과 지원자용 앱(Flutter)을 같은 API 위에 맡았습니다.",
    photoLabel: "WEB + APP · 같은 API",
    facts: [
      { term: "역할", desc: ["프론트엔드 · 앱 (4인 팀)"] },
      { term: "스택", desc: ["React · TypeScript · Flutter · FastAPI"] },
      { term: "수상", desc: ["원티드 AI Championship 2026 ", { strong: "인기상" }, " · 1,389팀 중 TOP 20"] },
    ],
    links: [
      { label: "서비스 보기", href: "https://seuk.suvisdev.cloud" },
      { label: "개발 보고서", href: "https://ats.minahdev.cloud" },
      { label: "GitHub", href: "https://github.com/Seuk-Team/Arda" },
    ],
    // 예시 사진 — 진짜 화면으로 바꿀 것
    cover: { src: "/images/arda-cover.jpg", alt: "Arda 인트로 첫 화면", width: 2000, height: 989 },
    detail: {
      backHref: "/#arda",
      kindLabel: "팀 프로젝트 · 4인",
      award: ["원티드 AI Championship 2026 ", { strong: "인기상" }, " · 1,389팀 중 TOP 20"],
      meta: [
        { term: "역할", lines: ["프론트엔드 · 앱", "(4인 팀)"] },
        { term: "기간", lines: ["2026.08 – 2026.10"] },
        { term: "플랫폼", lines: ["담당자용 웹 (React)", "안드로이드 앱 (Flutter)"] },
        {
          term: "링크",
          lines: [
            { label: "서비스 보기", href: "https://seuk.suvisdev.cloud" },
            { label: "개발 보고서", href: "https://ats.minahdev.cloud" },
            { label: "GitHub", href: "https://github.com/Seuk-Team/Arda" },
          ],
        },
      ],
      overview: {
        paragraphs: [
          "AI 기반 채용 프로세스 자동화 및 지원자 통합 관리 플랫폼입니다. 지원자 검색·서류 심사·AI 면접·일정 조율·메일 발송을 한 화면에서 끝냅니다.",
          "4인 팀에서 담당자용 웹(React)과 안드로이드 앱(Flutter) 두 도메인을 맡았습니다. 두 클라이언트는 같은 FastAPI를 씁니다. 9월 초 팀이 재배치되면서 프론트엔드를 넘겨받아 앱과 함께 맡았습니다.",
        ],
      },
      numbers: [
        { value: "25", unit: "장", lines: ["웹 화면", "목업 8장에서 출발"] },
        { value: "23", unit: "장", lines: ["앱 화면", "담당자 · 지원자 한 앱에"] },
        { value: "373", unit: "개", lines: ["앱 위젯 테스트", "30파일"] },
      ],
      quote: {
        text: "“API를 제대로 설계하면 클라이언트가 몇 개든 붙는다.”",
        source: "— 앱 트랙의 미션, 개발 보고서에서",
      },
      body: {
        kind: "role",
        eyebrow: "My role",
        title: "맡은 일",
        tracks: [
          {
            tag: "WEB · REACT",
            title: "목업 8장을 실제 제품으로",
            items: [
              "Vite · TypeScript 뼈대와 공통 컴포넌트 (사이드바 · 테이블 · 뱃지 · 토스트)",
              "칸반 뷰 · 드래그 단계 이동 · 낙관적 업데이트와 롤백",
              "업로드 진행률 · 768px 모바일 웹",
              "아르 챗 콘솔 · AI 면접(실시간 포함) · 지원자 포털 · 인적성 설문 · 면접 시간 조율 · 지원자 종합 평가",
            ],
          },
          {
            tag: "APP · FLUTTER",
            title: "같은 API를 쓰는 두 번째 클라이언트",
            items: [
              "담당자 · 면접관이 이동 중에 지원자를 확인하고 단계를 바꾸고 평가를 남기는 안드로이드 앱",
              "한 앱을 담당자와 지원자가 함께 — 지원자 화면은 탭 밖에 따로, 지원자 전용 토큰",
              "지원 현황 · AI 면접 · 실시간 면접 · 인적성 검사 · 면접 시간 조율",
              "위젯 테스트 373개로 화면 동작 고정",
            ],
          },
        ],
      },
      gallery: [
        { src: "/images/arda-kanban.jpg", alt: "Arda 칸반 보드 화면", width: 680, height: 850 },
        { src: "/images/arda-interview.jpg", alt: "Arda AI 면접방 화면", width: 800, height: 1000 },
        { src: "/images/arda-applicant.jpg", alt: "Arda 모바일 지원자 상세 화면", width: 800, height: 1001 },
      ],
      stack: [
        { term: "웹", desc: "React · TypeScript · Vite · Vercel 배포" },
        { term: "앱", desc: "Flutter · Dart · 안드로이드 전용" },
        { term: "공통 API", desc: "FastAPI (팀 백엔드)" },
      ],
      devlog: {
        intro: "흐름은 12장짜리 개발 보고서에, 하나씩의 사건은 개발 로그에 남겼습니다.",
        posts: [
          {
            date: "2026.09.04",
            title: "개발 서버에서는 안 보이던 버그",
            desc: "손으로 쓴 -webkit- 접두사 때문에 배포 번들에서 표준 선언이 통째로 사라졌습니다. 개발 서버는 미니파이를 하지 않아 끝까지 드러나지 않았습니다.",
            href: "https://dev.minahdev.cloud/2026/09/04/prod-only-css-bug/",
          },
          {
            date: "2026.09.16",
            title: "면접이 끝나도 카메라가 안 꺼지던 것",
            desc: "카메라를 놓는 코드를 dispose()에만 뒀는데, IndexedStack이 탭을 살려 두어 그 화면은 앱이 살아 있는 한 dispose되지 않았습니다. 끝나는 길 세 곳 모두에서 놓게 했습니다.",
            href: "https://dev.minahdev.cloud/2026/09/16/release-the-camera/",
          },
        ],
        links: [
          { label: "12장짜리 개발 보고서", href: "https://ats.minahdev.cloud" },
          { label: "Arda 개발 로그", href: "https://dev.minahdev.cloud/arda/" },
        ],
      },
      sibling: { label: "Previous project", slug: "pace" },
    },
  },
];

export function getWork(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug);
}

export const contact: { num: string; eyebrow: string; title: string; description: string } = {
  num: "04",
  eyebrow: "Contact",
  title: "함께 만들 것이 있다면",
  description: "새 프로젝트 제안과 협업 문의 모두 환영합니다.",
};

export const footer: { note: string; stamp: string; toTop: LinkItem } = {
  note: `© ${site.copyrightYear} ${site.name}. 이 사이트는 직접 디자인하고 만들었습니다.`,
  stamp: `LAST UPDATED ${site.lastUpdated}`,
  toTop: { label: "맨 위로 ↑", href: "#home" },
};
