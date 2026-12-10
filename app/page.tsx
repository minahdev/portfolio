import { GridLines } from "@/components/GridLines";
import { SiteBehaviors } from "@/components/SiteBehaviors";
import { SiteHeader } from "@/components/SiteHeader";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { TimelineSkills } from "@/components/home/TimelineSkills";
import { WorkChapter } from "@/components/home/WorkChapter";
import { works, worksIntro } from "@/lib/content";

/** 메인 — 장 6개. 넓은 화면에서는 .deck 이 스크롤 컨테이너가 되어 한 장씩 넘어간다(app/styles/deck.css). */
export default function Home() {
  return (
    <>
      <GridLines />
      <SiteHeader current="home" />
      <div className="deck" id="deck">
        <main id="main">
          <Hero />
          <About />
          <TimelineSkills />
          {works.map((work, i) => (
            <WorkChapter key={work.slug} work={work} intro={i === 0 ? worksIntro : undefined} />
          ))}
          <Contact />
        </main>
      </div>
      <SiteBehaviors />
    </>
  );
}
