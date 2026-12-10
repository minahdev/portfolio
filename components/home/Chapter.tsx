import type { ReactNode } from "react";
import { chapters, type ChapterId } from "@/lib/content";

/** 메인의 한 장. 바탕(tone)과 내비 연결(nav)은 content 의 chapters 에서 가져온다. */
export function Chapter({ id, className, children }: { id: ChapterId; className?: string; children: ReactNode }) {
  const chapter = chapters.find((c) => c.id === id);
  if (!chapter) throw new Error(`content.ts 의 chapters 에 "${id}" 장이 없습니다`);
  return (
    <section id={id} className={className ? `chapter ${className}` : "chapter"} data-tone={chapter.tone} data-nav={chapter.nav}>
      {children}
    </section>
  );
}
