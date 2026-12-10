"use client";

import { useEffect } from "react";
import { mountChapterEnter } from "@/lib/chapter-enter";
import { mountSiteBehaviors } from "@/lib/site-behaviors";

/** 메인의 덱 동작과 등장 효과를 붙이고, 페이지를 떠날 때(상세로 가면) 전부 뗀다. */
export function SiteBehaviors() {
  useEffect(() => {
    const offDeck = mountSiteBehaviors();
    const offEnter = mountChapterEnter();
    return () => {
      offEnter();
      offDeck();
    };
  }, []);
  return null;
}
