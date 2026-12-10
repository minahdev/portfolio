"use client";

import { useEffect } from "react";
import { mountSiteBehaviors } from "@/lib/site-behaviors";

/** 메인의 덱 동작을 붙이고, 페이지를 떠날 때(상세로 가면) 전부 뗀다. */
export function SiteBehaviors() {
  useEffect(() => mountSiteBehaviors(), []);
  return null;
}
