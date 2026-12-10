import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { works, type Work, type worksIntro } from "@/lib/content";
import { Lines, RichText } from "../RichText";
import { Chapter } from "./Chapter";

/** 프로젝트 하나 = 메인의 한 장. 첫 프로젝트 장에만 Works 머리(intro)가 붙는다. 두 번째부터는 사진과 글의 좌우가 번갈아 바뀐다. */
export function WorkChapter({ work, intro }: { work: Work; intro?: typeof worksIntro }) {
  const index = works.indexOf(work);
  const position = index === 0 ? "work-chapter--first" : index === works.length - 1 ? "work-chapter--last" : "";
  const detailHref = `/works/${work.slug}`;
  // 두 번째 프로젝트부터 사진·글 좌우가 번갈아 바뀐다 — 들어오는 방향도 화면에 보이는 쪽을 따른다
  const flip = index % 2 === 1;
  return (
    <Chapter id={work.chapterId} className={`work-chapter ${position}`.trim()}>
      <div className="wrap sec">
        {intro && (
          <div className="g6 works-intro">
            <div className="works-head" data-enter="left">
              <p className="eyebrow-num">{intro.num}</p>
              <p className="section-label">{intro.eyebrow}</p>
            </div>
            <div className="works-title-col" data-enter="right">
              <h2 className="works-title">
                <Lines lines={intro.titleLines} />
              </h2>
              <p className="works-desc">{intro.description}</p>
            </div>
          </div>
        )}
        <article className={flip ? "g6 work work--flip" : "g6 work"}>
          <div className="work-photo" data-enter={flip ? "right" : "left"}>
            <Image
              src={work.cover.src}
              alt={work.cover.alt}
              width={work.cover.width}
              height={work.cover.height}
              sizes="(max-width: 860px) 90vw, 50vw"
            />
            <span className="work-label">{work.photoLabel}</span>
          </div>
          <div className="work-text" data-enter={flip ? "left" : "right"}>
            <p className="work-kicker">
              <span className="work-num">{work.num}</span>
              <span className="work-kind">
                {work.kind} · {work.period}
              </span>
            </p>
            <h3 className="work-title">
              <Link href={detailHref}>{work.title}</Link>
            </h3>
            <p className="work-tagline">{work.tagline}</p>
            <p className="work-summary">{work.summary}</p>
            <dl className="work-facts">
              {work.facts.map((f) => (
                <Fragment key={f.term}>
                  <dt>{f.term}</dt>
                  <dd>
                    <RichText value={f.desc} />
                  </dd>
                </Fragment>
              ))}
            </dl>
            <div className="work-links">
              <Link className="ul work-more" href={detailHref}>
                프로젝트 자세히 보기 →
              </Link>
              {work.links.map((l) => (
                <a key={l.href} className="ul" href={l.href} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>
        </article>
      </div>
    </Chapter>
  );
}
