import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { media } from "@/data/media";
import { ZunoSignalStage } from "@/components/cinematic/ZunoSignalStage";
import { Gallery } from "@/components/ui/MediaFrame";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(project => project.slug === slug);
  if (index === -1) notFound();
  return { project: projects[index], index };
}

export async function generateMetadata(props: Props) {
  const { project } = await getProject(props);
  return {
    title: project.title,
    description: project.overview,
    openGraph: { title: project.title, description: project.overview, type: "article" },
  };
}

export default async function Study(props: Props) {
  const { project, index } = await getProject(props);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const isZuno = project.slug === "zuno-media-management";
  const isMeta = project.slug === "meta-clutch";
  const isSir = project.slug === "shot-in-reality";
  const isDark = isZuno || isMeta || isSir;
  const bg = isZuno ? "#121417" : isMeta ? "#141414" : isSir ? "#090909" : "#F1EEE7";
  const fg = isDark ? "#F2EEE5" : "#10120F";
  const muted = isDark ? "rgba(242,238,229,0.68)" : "rgba(16,18,15,0.62)";
  const line = isDark ? "rgba(242,238,229,0.14)" : "rgba(16,18,15,0.14)";
  const accent = isZuno
    ? "#BFFF2E"
    : isMeta
    ? "#E6A34F"
    : isSir
    ? "#E6A34F"
    : project.slug === "academic-productions"
    ? "#777269"
    : "#F4A340";

  return (
    <article
      className="study-page"
      style={{ background: bg, color: fg }}
      data-nav-theme={isDark ? "dark" : "light"}
    >
      <div className="wrap">
        <Link
          href={isMeta ? "/#craft" : isZuno ? "/#zuno" : "/#work"}
          className="inline-flex items-center gap-2 meta-label min-h-11"
          style={{ color: muted }}
        >
          <ArrowLeft size={14} aria-hidden />
          Return to portfolio
        </Link>

        <header className="mt-10 pb-12" style={{ borderBottom: `1px solid ${line}` }}>
          <p className="meta-label" style={{ color: accent }}>
            {project.category}
            {project.location ? ` · ${project.location}` : ""}
          </p>
          <h1 className="display-h text-[clamp(2.8rem,6.8vw,5.8rem)] mt-4">
            {project.title}
          </h1>
          {project.tagline && (
            <p className="display-h text-[clamp(1.2rem,2vw,1.65rem)] font-medium mt-3" style={{ color: muted }}>
              {project.tagline}
            </p>
          )}
          {project.status && (
            <p className="meta-label mt-4" style={{ color: muted }}>{project.status}</p>
          )}
        </header>

        {isZuno && media.zunoLogo && (
          <div className="py-10" style={{ borderBottom: `1px solid ${line}` }}>
            <div className="max-w-[520px]">
              <ZunoSignalStage src={media.zunoLogo.src} alt={media.zunoLogo.alt} priority />
            </div>
          </div>
        )}

        <Gallery media={project.media} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12" style={{ borderBottom: `1px solid ${line}` }}>
          <h2 className="lg:col-span-4 display-h text-[1.5rem]">{project.role}</h2>
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[1.08rem] leading-[1.75] max-w-[60ch]">{project.overview}</p>
            {project.context && (
              <p className="text-[0.98rem] leading-[1.72] max-w-[60ch]" style={{ color: muted }}>{project.context}</p>
            )}
            {project.ethos && (
              <p className="text-[0.98rem] leading-[1.72] max-w-[60ch]" style={{ color: muted }}>{project.ethos}</p>
            )}
            {project.positioningNote && (
              <p className="text-[0.9rem] italic max-w-[58ch]" style={{ color: muted }}>{project.positioningNote}</p>
            )}
          </div>
        </div>

        {project.subProjects && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12" style={{ borderBottom: `1px solid ${line}` }}>
            <h2 className="lg:col-span-4 display-h text-[1.5rem]">Selected Productions</h2>
            <div className="lg:col-span-8 space-y-8">
              {project.subProjects.map(sub => (
                <div key={sub.title}>
                  <span className="meta-label" style={{ color: accent }}>{sub.format}</span>
                  <h3 className="display-h text-[1.8rem] mt-2">{sub.title}</h3>
                  <p className="text-[0.98rem] mt-2 max-w-[56ch]" style={{ color: muted }}>{sub.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {!!project.responsibilities.length && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12" style={{ borderBottom: `1px solid ${line}` }}>
            <h2 className="lg:col-span-4 display-h text-[1.5rem]">
              {project.status ? "Areas of exploration" : "Scope of work"}
            </h2>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-[0.96rem]">
              {project.responsibilities.map(item => (
                <li key={item} className="py-2" style={{ borderBottom: `1px solid ${line}` }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.brandDetails && (
          <div className="py-12" style={{ borderBottom: `1px solid ${line}` }}>
            <h2 className="display-h text-[1.6rem] mb-8">{project.relationship}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {project.brandDetails.map(brand => (
                <div key={brand.name} className="pt-5" style={{ borderTop: `1px solid ${line}` }}>
                  <h3 className="display-h text-[1.6rem]" style={{ color: accent }}>{brand.name}</h3>
                  <p className="text-[0.94rem] mt-2" style={{ color: muted }}>{brand.focus.join(" · ")}</p>
                  {brand.metrics && (
                    <p className="meta-label mt-3" style={{ color: "#F4A340" }}>
                      {brand.metrics.label}: {brand.metrics.items.join(" · ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.client && (
          <div className="py-12" style={{ borderBottom: `1px solid ${line}` }}>
            <p className="meta-label" style={{ color: accent }}>Featured Client · Through {project.client.agency}</p>
            <h2 className="display-h text-[2.2rem] mt-2">{project.client.title}</h2>
            <p className="text-[1rem] mt-3 max-w-[60ch]" style={{ color: muted }}>{project.client.overview}</p>
            <div className="mt-8 pt-6" style={{ borderTop: `1px solid ${line}` }}>
              <p className="meta-label" style={{ color: "#F4A340" }}>Featured Campaign</p>
              <h3 className="display-h text-[1.7rem] mt-2">{project.client.campaign}</h3>
              <p className="text-[0.96rem] mt-2 max-w-[58ch]" style={{ color: muted }}>{project.client.campaignOverview}</p>
              <p className="meta-label mt-4" style={{ color: muted }}>
                {project.client.campaignContributions.join(" · ")}
              </p>
            </div>
          </div>
        )}

        <nav aria-label="Case study pagination" className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-12">
          <div>
            <span className="meta-label block mb-2" style={{ color: muted }}>Previous</span>
            <Link href={`/work/${prev.slug}`} className="inline-flex items-center gap-3 display-h text-[1.5rem] hover:opacity-70">
              <ArrowLeft size={16} aria-hidden />
              {prev.title}
            </Link>
          </div>
          <div className="sm:text-right">
            <span className="meta-label block mb-2" style={{ color: muted }}>Next</span>
            <Link href={`/work/${next.slug}`} className="inline-flex items-center gap-3 display-h text-[1.5rem] hover:opacity-70">
              {next.title}
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </nav>
      </div>
    </article>
  );
}
