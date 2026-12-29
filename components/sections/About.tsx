import Image from "next/image";
import { profile } from "@/data/profile";
import { media } from "@/data/media";

export function About() {
  return (
    <section id="about" className="person-about optical-about dc-about" data-nav-theme="light">
      <div className="about-art">
        {/* Oversized magazine numeral passing behind the transparent cutout portrait */}
        <span className="dc-about-bg-num" aria-hidden="true">02</span>
        <span className="dc-about-ghost-word" aria-hidden="true">PERSPECTIVE</span>

        <p className="editorial-label dc-about-label">02 / Focus — The person behind the lens</p>

        <h2 className="about-title">
          <span>The person</span>
          <span>behind</span>
          <span>
            the lens<span>.</span>
          </span>
        </h2>

        <div className="about-rule" aria-hidden="true" />

        {/* Existing transparent portrait kept ONLY inside About */}
        <div className="about-portrait">
          {media.portrait && (
            <Image
              src={media.portrait.src}
              alt={media.portrait.alt}
              fill
              unoptimized
              sizes="(max-width:767px) 110vw, 58vw"
              className="real-cutout"
            />
          )}
        </div>

        <p className="portrait-caption">
          Hrithik Syam
          <br />
          <span>Kerala, India / A different perspective.</span>
        </p>

        <div className="about-manifesto-block about-manifesto">
          <span className="dc-manifesto-rule" aria-hidden="true" />
          <p>
            I work at the intersection of creativity, communication and business — finding the story within an idea and shaping how it is seen.
          </p>
        </div>
      </div>

      <div className="about-reading wrap">
        <div className="about-pillars">
          <span>
            <small>01</small>Creativity.
          </span>
          <span>
            <small>02</small>Communication.
          </span>
          <span>
            <small>03</small>Business.
          </span>
        </div>
        <div className="about-biography">
          {profile.biography.map(p => (
            <p key={p}>{p}</p>
          ))}
          <div className="about-method">
            {profile.philosophy.map((p, i) => (
              <span key={p}>
                <small>0{i + 1}</small>
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
