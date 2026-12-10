import { site } from "@/lib/content";

// 임시 — 다음 작업에서 메인 6장으로 바뀐다
export default function Home() {
  return (
    <main id="main">
      <h1>{site.name}</h1>
    </main>
  );
}
