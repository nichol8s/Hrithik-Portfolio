import { interests } from "@/data/interests";
import { media } from "@/data/media";
import { MediaFrame } from "../ui/MediaFrame";

export function BeyondTheFrame() {
  return (
    <section className="section surface-ivory" id="interests" data-nav-theme="light">
      <div className="wrap">
        <div className="editorial-grid">
          <div>
            <p className="mono-meta text-[var(--olive-muted)] mb-4">
              Beyond the Brief
            </p>
            {media.interests.length ? (
              media.interests.map(asset => <MediaFrame asset={asset} key={asset.src} />)
            ) : (
              <div className="aperture-plate" aria-hidden="true">
                <span className="mono-meta text-[var(--olive-muted)]">
                  Personal Notes · 08
                </span>
                <svg viewBox="0 0 240 240" className="w-full max-w-[210px] mx-auto opacity-65" fill="none">
                  <circle cx="120" cy="120" r="98" stroke="#535B40" strokeWidth="0.9" />
                  <circle cx="120" cy="120" r="72" stroke="#B6A176" strokeWidth="0.8" />
                  <circle cx="120" cy="120" r="42" stroke="#292E23" strokeWidth="1" />
                  <circle cx="120" cy="120" r="6" fill="#292E23" />
                  <line x1="120" y1="8" x2="120" y2="232" stroke="#535B40" strokeWidth="0.5" strokeDasharray="3 5" />
                  <line x1="8" y1="120" x2="232" y2="120" stroke="#535B40" strokeWidth="0.5" strokeDasharray="3 5" />
                </svg>
                <span className="serif-italic text-lg text-[var(--olive-deep)]">
                  Machines, stories, and quiet craft.
                </span>
              </div>
            )}
          </div>

          <div>
            <h3 className="serif-display text-[clamp(2.8rem,5.4vw,5rem)] text-[var(--olive-black)] mb-8">
              Beyond the <span className="serif-italic">Brief.</span>
            </h3>
            {interests.map(([title, description]) => (
              <div key={title} className="interest-item">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
