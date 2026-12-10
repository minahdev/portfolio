import type { Metadata, Viewport } from "next";
import { DM_Sans, Herr_Von_Muellerhoff, Noto_Sans_KR, Noto_Serif_KR, Playfair_Display } from "next/font/google";
import { site } from "@/lib/content";
import { DECK_QUERY } from "@/lib/deck-query";
import "./globals.css";

// 서체는 전부 next/font 로 셀프호스팅한다. app/styles/base.css 가 아래 변수 이름으로 참조한다.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans" });
// 한글 서체는 파일이 커서 미리 받지 않는다(preload: false) — 쓰이는 글자 조각만 그때그때 받는다.
const notoSansKr = Noto_Sans_KR({ weight: ["400", "500", "700"], variable: "--font-noto-sans-kr", preload: false });
const notoSerifKr = Noto_Serif_KR({ weight: ["400", "700"], variable: "--font-noto-serif-kr", preload: false });
const signature = Herr_Von_Muellerhoff({ subsets: ["latin"], weight: "400", variable: "--font-signature" });

/**
 * 첫 페인트 전에 <html> 에 .js / .js-deck 을 심는다.
 * 하이드레이션 뒤에 붙이면 "긴 세로 스크롤 → 덱" 으로 레이아웃이 한 번 튄다.
 * 덱은 메인("/")에만 있다 — 상세 페이지를 바로 열 때 화면이 잠기지 않도록 경로도 본다.
 * 최종 판정은 site-behaviors 가 다시 하므로 여기서는 미디어쿼리만 본다.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(location.pathname==='/'&&window.matchMedia('${DECK_QUERY}').matches){d.classList.add('js-deck');}}catch(e){}})();`;

const title = `${site.name} · ${site.role} 포트폴리오`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  openGraph: {
    title,
    description: site.description,
    url: "/",
    siteName: title,
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const fontVars = [playfair, dmSans, notoSansKr, notoSerifKr, signature].map((f) => f.variable).join(" ");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: bootScript 가 하이드레이션 전에 class 를 바꿔 두므로 그 차이는 무시한다
    <html lang="ko" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
