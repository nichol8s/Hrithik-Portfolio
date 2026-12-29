import { skills } from "@/data/skills";

export function Expertise() {
  return (
    <section id="expertise" className="surface-sand pb-[var(--space)]" data-nav-theme="light">
      <div className="wrap">
        <p className="mono-meta text-[var(--olive-muted)] mb-6">
          Areas of Practice &amp; Developing Expertise
        </p>
        <div>
          {Object.entries(skills).map(([category, list]) => (
            <div key={category} className="skill-group">
              <h3>{category}</h3>
              <div className="skill-list">
                {list.map(item => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
