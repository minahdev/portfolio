import Image from "next/image";
import { about } from "@/lib/content";
import { Chapter } from "./Chapter";

export function About() {
  const { photo } = about;
  return (
    <Chapter id="about" className="about">
      <div className="wrap sec">
        <div className="g6 about-grid">
          <div className="about-head" data-enter="left">
            <p className="eyebrow-num">{about.num}</p>
            <h2 className="section-label">{about.title}</h2>
          </div>
          <div className="about-statements" data-enter="left">
            {about.statements.map((s) => (
              <p key={s}>{s}</p>
            ))}
          </div>
          <div className="about-photo" data-enter="right">
            <div className="about-photo-block" aria-hidden="true" />
            <div className="about-photo-frame">
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 860px) 90vw, 30vw" />
            </div>
          </div>
          <div className="about-stats" data-enter="right">
            {about.stats.map((s) => (
              <div key={s.label}>
                <p className="stat-value">
                  {s.value}
                  <span className="stat-unit">{s.unit}</span>
                </p>
                <p className="stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chapter>
  );
}
