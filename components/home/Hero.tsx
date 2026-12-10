import Image from "next/image";
import { hero } from "@/lib/content";
import { Lines, RichText } from "../RichText";
import { Chapter } from "./Chapter";

export function Hero() {
  const { photo, signature } = hero;
  return (
    <Chapter id="home" className="hero">
      <div className="wrap">
        <div className="g6 hero-grid">
          <div className="hero-copy" data-enter="left">
            <p className="hero-greeting">{hero.greeting}</p>
            <h1 className="hero-title">
              <Lines lines={hero.titleLines} />
            </h1>
            <p className="hero-intro">
              <RichText value={hero.intro} />
            </p>
            <div className="hero-actions">
              <a className="ul" href={hero.cta.href}>
                {hero.cta.label}
              </a>
              <a className="ul" href={hero.github.href} target="_blank" rel="noreferrer">
                {hero.github.label}
              </a>
            </div>
          </div>
          <div className="hero-photo" data-enter="right">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 860px) 90vw, 35vw"
              loading="eager"
              fetchPriority="high"
            />
            <span className="hero-signature" style={{ left: `${signature.left}%`, top: `${signature.top}%` }}>
              {signature.text}
            </span>
          </div>
          <div className="hero-vtext" aria-hidden="true">
            <span className="hero-vtext-label">{hero.scrollHint}</span>
            <span className="hero-vtext-line" />
          </div>
        </div>
      </div>
    </Chapter>
  );
}
