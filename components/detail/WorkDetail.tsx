import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { GridLines } from "@/components/GridLines";
import { Lines, RichText } from "@/components/RichText";
import { SiteHeader } from "@/components/SiteHeader";
import { footer, getWork, type LinkItem, type Work } from "@/lib/content";

const BACK_LABEL = "← 전체 작업으로";

/** 바깥 주소 링크 — 새 탭, 끝에 ↗ */
function OutLink({ link, className }: { link: LinkItem; className?: string }) {
  return (
    <a className={className} href={link.href} target="_blank" rel="noreferrer">
      {link.label} ↗
    </a>
  );
}

/** 섹션 왼쪽 두 칸의 작은 영문 이름표 */
function Label({ children }: { children: string }) {
  return <p className="dt-label">{children}</p>;
}

/**
 * 프로젝트 상세 — 시안 Pace.dc.html·Arda.dc.html 순서 그대로.
 * 메인과 달리 덱이 아니라 그냥 스크롤되는 긴 페이지다(#deck 없음).
 */
export function WorkDetailView({ work }: { work: Work }) {
  const d = work.detail;
  const sibling = getWork(d.sibling.slug);
  const isNext = d.sibling.label === "Next project";

  return (
    <>
      <GridLines />
      <SiteHeader current="works" />
      <main id="main" className="detail">
        {/* 제목·메타·대표 사진 */}
        <section className="dt-sec dt-intro">
          <div className="wrap">
            <Link className="dt-back" href={d.backHref}>
              {BACK_LABEL}
            </Link>
            <div className="g6 dt-head">
              <div className="dt-side">
                <p className="dt-num">{work.num}</p>
                <p className="dt-kind">{d.kindLabel}</p>
              </div>
              <div className="dt-main">
                <h1 className="dt-title">{work.title}</h1>
                <p className="dt-tagline">{work.tagline}</p>
                {d.award && (
                  <p className="dt-award">
                    <span className="dt-award-tag">AWARD</span>
                    <span>
                      <RichText value={d.award} />
                    </span>
                  </p>
                )}
                <dl className="dt-meta">
                  {d.meta.map((m) => (
                    <div key={m.term}>
                      <dt>{m.term}</dt>
                      <dd>
                        {m.lines.map((line, i) => (
                          <Fragment key={i}>
                            {i > 0 && <br />}
                            {typeof line === "string" ? line : <OutLink link={line} className="dt-meta-link" />}
                          </Fragment>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="dt-cover">
              <Image
                src={work.cover.src}
                alt={work.cover.alt}
                fill
                sizes="(max-width: 860px) 100vw, 90rem"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="dt-sec dt-sec--flush">
          <div className="wrap g6">
            <Label>Overview</Label>
            <div className="dt-main">
              <h2 className="dt-h2 dt-h2--loose">어떤 서비스인가</h2>
              <div className="dt-paras">
                {d.overview.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {d.overview.audiences && (
                <dl className="dt-audiences">
                  {d.overview.audiences.map((a) => (
                    <div key={a.term}>
                      <dt>{a.term}</dt>
                      <dd>{a.desc}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </section>

        {/* In numbers + 인용 (검은 띠) */}
        <section className="dt-sec dt-dark">
          <div className="wrap g6 dt-numbers-grid">
            <Label>In numbers</Label>
            <div className="dt-numbers">
              {d.numbers.map((n) => (
                <div key={n.value}>
                  <p className="dt-number">
                    {n.value}
                    <span className="dt-unit">{n.unit}</span>
                  </p>
                  <p className="dt-number-desc">
                    <Lines lines={n.lines} />
                  </p>
                </div>
              ))}
            </div>
            <blockquote className="dt-quote">
              <p className="dt-quote-text">{d.quote.text}</p>
              <p className="dt-quote-source">{d.quote.source}</p>
            </blockquote>
          </div>
        </section>

        {/* Features 또는 My role + 화면 3장 */}
        <section className="dt-sec">
          <div className="wrap g6 dt-body-grid">
            <Label>{d.body.eyebrow}</Label>
            <div className="dt-main">
              {d.body.kind === "features" ? (
                <>
                  <h2 className="dt-h2">{d.body.title}</h2>
                  <ol className="dt-features">
                    {d.body.items.map((item, i) => (
                      <li key={item.title}>
                        <span className="dt-feature-num">{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <p className="dt-feature-title">{item.title}</p>
                          <p className="dt-feature-desc">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </>
              ) : (
                <>
                  <h2 className="dt-h2 dt-h2--loose">{d.body.title}</h2>
                  <div className="dt-tracks">
                    {d.body.tracks.map((t) => (
                      <div key={t.tag}>
                        <p className="dt-track-tag">{t.tag}</p>
                        <p className="dt-track-title">{t.title}</p>
                        <ul className="dt-track-list">
                          {t.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
            <div className="dt-gallery">
              {d.gallery.map((img) => (
                <div key={img.src} className="dt-shot">
                  <Image src={img.src} alt={img.alt} fill sizes="(max-width: 860px) 50vw, 30vw" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stack */}
        <section className="dt-sec dt-sec--flush">
          <div className="wrap g6">
            <Label>Stack</Label>
            <div className="dt-main">
              <h2 className="dt-h2">기술 스택</h2>
              <dl className="dt-rows">
                {d.stack.map((s) => (
                  <div key={s.term} className="dt-row">
                    <dt>{s.term}</dt>
                    <dd>{s.desc}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Dev log (검은 띠) */}
        <section className="dt-sec dt-dark">
          <div className="wrap g6">
            <Label>Dev log</Label>
            <div className="dt-main">
              <h2 className="dt-h2 dt-h2--tight">부딪히고 고친 것들</h2>
              <p className="dt-devlog-intro">{d.devlog.intro}</p>
              <div className="dt-posts">
                {d.devlog.posts.map((p) => (
                  <a key={p.href} className="dt-row dt-post" href={p.href} target="_blank" rel="noreferrer">
                    <span className="dt-post-date">{p.date}</span>
                    <span className="dt-post-body">
                      <span className="dt-post-title">{p.title} ↗</span>
                      <span className="dt-post-desc">{p.desc}</span>
                    </span>
                  </a>
                ))}
              </div>
              <div className="dt-devlog-links">
                {d.devlog.links.map((l) => (
                  <OutLink key={l.href} link={l} className="ul" />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 다음/이전 프로젝트 + 꼬리말 */}
        <section className="dt-sec dt-end">
          <div className="wrap">
            {sibling && (
              <div className="g6">
                <Label>{d.sibling.label}</Label>
                <div className="dt-main">
                  <Link className="dt-sibling" href={`/works/${sibling.slug}`}>
                    <span className="dt-sibling-num">{sibling.num}</span>
                    <span className="dt-sibling-title">
                      {isNext ? `${sibling.title} →` : `← ${sibling.title}`}
                    </span>
                  </Link>
                  <p className="dt-sibling-tagline">{sibling.tagline}</p>
                </div>
              </div>
            )}
            <footer className="dt-footer">
              <span>{footer.note}</span>
              <Link href={d.backHref}>{BACK_LABEL}</Link>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
