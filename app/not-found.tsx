import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Missing() {
  return (
    <section
      className="study-page flex flex-col justify-center"
      style={{ background: "#F3EEE4", color: "#171A16" }}
      data-nav-theme="light"
    >
      <div className="wrap">
        <p className="meta-label" style={{ color: "#515D3D" }}>404</p>
        <h1 className="display-h text-[clamp(2.8rem,7vw,5.6rem)] my-4">
          Page not found.
        </h1>
        <Link href="/" className="action-quiet" style={{ color: "#171A16" }}>
          <ArrowLeft size={15} aria-hidden /> Return to portfolio
        </Link>
      </div>
    </section>
  );
}
