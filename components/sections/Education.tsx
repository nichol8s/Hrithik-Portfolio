import { education } from "@/data/profile";
import { SectionHeading } from "../ui/SectionHeading";

export function Education() {
  return (
    <section className="section surface-sand pb-16" id="practice" data-nav-theme="light">
      <div className="wrap">
        <SectionHeading number="08">Creative Practice</SectionHeading>

        {education.map(entry => (
          <div key={entry.institution} className="editorial-grid edu-timeline">
            <div>
              <p className="mono-meta text-[var(--olive-muted)]">
                Education · Expected {entry.expected}
              </p>
              <h3 className="serif-display text-[clamp(2.2rem,4vw,3.6rem)] text-[var(--olive-black)] mt-3">
                {entry.institution}
              </h3>
              <p className="mt-3 text-[1.02rem] text-[var(--espresso)]">
                {entry.degree}
              </p>
              <p className="mono-meta mt-2 text-[var(--olive-muted)]">
                {entry.location}
              </p>
            </div>
            <div>
              <p className="mono-meta text-[var(--olive-muted)] mb-4">
                Academic Interests
              </p>
              <div className="skill-list">
                {entry.interests.map(item => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
