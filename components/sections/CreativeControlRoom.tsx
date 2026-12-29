"use client";

import { useState } from "react";
import { skills } from "@/data/skills";
import { education, profile } from "@/data/profile";
import { interests } from "@/data/interests";

const DISCIPLINE_NOTES: Record<string, string> = {
  "Creative Production":
    "Applied across short-form automotive edits, reels, visual concepts and product-focused storytelling.",
  "Marketing & Strategy":
    "Connecting audience research and brand positioning to consistent social media planning and copywriting.",
  "Design & Communication":
    "Shaping campaign visuals, promotional posters, presentations and structured visual communication.",
  "Business & Entrepreneurship":
    "Built hands-on through founding Zuno Media Management, client communication and campaign execution.",
  "Technology & AI-Assisted Production":
    "Supporting modern production workflows with digital design tools and AI-assisted visual exploration.",
};

export function CreativeControlRoom() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const entries = Object.entries(skills);

  const toggle = (key: string) => {
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="capabilities" className="creative-practice" data-nav-theme="dark">
      <div className="wrap">
        <p className="editorial-label">06B / The practice behind the perspective</p>
        <h2>
          Curiosity is part
          <br />
          of the process<span>.</span>
        </h2>

        <div className="practice-grid">
          <div>
            <h3>Creative language</h3>
            <div className="practice-accordions">
              {entries.map(([category, list], index) => {
                const isOpen = !!openItems[category];
                const panelId = `skill-panel-${index}`;
                const btnId = `skill-btn-${index}`;
                const note = DISCIPLINE_NOTES[category];

                return (
                  <div
                    key={category}
                    className="practice-detail"
                    data-open={isOpen ? "true" : "false"}
                  >
                    <button
                      id={btnId}
                      type="button"
                      className="practice-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(category)}
                    >
                      <span className="practice-trigger-label">
                        <small>0{index + 1}</small>
                        {category}
                      </span>
                      <span className="practice-plus" aria-hidden="true">
                        +
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="practice-panel"
                      aria-hidden={!isOpen}
                    >
                      <div className="practice-panel-inner">
                        {note && <p className="practice-note">{note}</p>}
                        <ul className="practice-skill-list">
                          {list.map(skill => (
                            <li key={skill}>{skill}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="education-index">
            <h3>Education</h3>
            {education.map(entry => (
              <article key={entry.institution}>
                <small>{entry.period}</small>
                <h4>{entry.institution}</h4>
                <p>{entry.degree}</p>
                {entry.detail && <p className="education-detail">{entry.detail}</p>}
                <small>{entry.location}</small>
              </article>
            ))}
            <p className="practice-languages">
              <span>Languages</span> {profile.languages.join(" / ")}
            </p>
          </div>
        </div>

        <div className="interests-index">
          <h3>Beyond the brief</h3>
          {interests.map(([title, desc]) => (
            <div key={title}>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
