import { skills, timeline } from "@/lib/content";
import { Lines } from "../RichText";
import { Chapter } from "./Chapter";

export function TimelineSkills() {
  return (
    <Chapter id="timeline" className="timeline">
      <div className="wrap sec">
        <div className="g6 ts-grid">
          <h3 className="ts-title">{timeline.title}</h3>
          <ol className="tl-list">
            {timeline.items.map((item) => (
              <li key={item.period} className="tl">
                <span className="tl-period">{item.period}</span>
                <div className="tl-body">
                  <p className="tl-title">
                    {item.title}
                    {item.now && <span className="tl-now">NOW</span>}
                  </p>
                  <p className="tl-desc">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <h3 className="ts-title">{skills.title}</h3>
          <div className="skills-grid">
            {skills.groups.map((g) => (
              <div key={g.num} className="skill-group">
                <p className="skill-num">{g.num}</p>
                <p className="skill-label">{g.label}</p>
                <p className="skill-items">
                  <Lines lines={g.items} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chapter>
  );
}
