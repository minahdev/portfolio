import { Fragment } from "react";
import type { Rich } from "@/lib/content";

/** 일부를 굵게 쓰는 문구 — 문자열은 그대로, { strong } 은 <strong>. */
export function RichText({ value }: { value: Rich }) {
  return (
    <>
      {value.map((part, i) =>
        typeof part === "string" ? <Fragment key={i}>{part}</Fragment> : <strong key={i}>{part.strong}</strong>,
      )}
    </>
  );
}

/** 시안의 <br> 줄바꿈 — 배열 한 칸이 한 줄. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  );
}
