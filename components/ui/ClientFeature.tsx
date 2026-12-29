import { zuno } from "@/data/experience";
import { Gallery } from "./MediaFrame";

export function ClientFeature({
  client,
  dark = false,
}: {
  client: typeof zuno.client;
  dark?: boolean;
}) {
  return (
    <div className="kealps-panel">
      <div className="editorial-grid">
        <div>
          <p className={`mono-meta ${dark ? "text-[var(--brass)]" : "text-[var(--olive-muted)]"}`}>
            Featured Client · Through {client.agency}
          </p>
          <h4 className={`serif-display text-[clamp(2.2rem,4vw,3.4rem)] mt-3 ${dark ? "text-[var(--ivory)]" : "text-[var(--olive-black)]"}`}>
            {client.title}
          </h4>
          <p className={`mono-meta mt-2 ${dark ? "text-[var(--stone)]" : "text-[var(--olive-muted)]"}`}>
            {client.category}
          </p>
        </div>

        <div>
          <p className={`text-[1rem] leading-[1.75] ${dark ? "text-[var(--sand)]" : "text-[var(--ink-light-body)]"}`}>
            {client.overview}
          </p>

          <ul className="zuno-services mt-6" aria-label="KEALPS responsibilities">
            {client.responsibilities.map(item => (
              <li key={item} className={dark ? "" : "!text-[var(--ink-light-body)]"}>
                — {item}
              </li>
            ))}
          </ul>

          <div className={`mt-8 pt-6 border-t ${dark ? "border-[var(--line-dark)]" : "border-[var(--line-light)]"}`}>
            <p className={`mono-meta ${dark ? "text-[var(--brass)]" : "text-[var(--olive-muted)]"}`}>
              Featured Campaign
            </p>
            <h5 className={`serif-italic text-[clamp(1.6rem,2.4vw,2.15rem)] mt-2 ${dark ? "text-[var(--ivory)]" : "text-[var(--olive-black)]"}`}>
              {client.campaign}
            </h5>
            <p className={`mt-2 text-[0.95rem] leading-[1.7] ${dark ? "text-[var(--stone)]" : "text-[var(--ink-light-body)]"}`}>
              {client.campaignOverview}
            </p>
            <p className={`mono-meta mt-4 ${dark ? "text-[var(--stone)]" : "text-[var(--olive-muted)]"}`}>
              Contribution: {client.campaignContributions.join(" · ")}
            </p>
          </div>

          <Gallery media={client.media} />
        </div>
      </div>
    </div>
  );
}
