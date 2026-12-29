"use client";

import Link from "next/link";
import { profile } from "@/data/profile";
import { MotionPreference } from "../ui/MotionPreference";

export function Footer() {
  return (
    <footer className="site-footer frame-footer dc-footer">
      <div className="dc-aperture-line" aria-hidden="true" />
      <div className="wrap">
        <Link className="footer-signature" href="/#hero">
          HRITHIK SYAM<span>FRAME BY FRAME.</span>
        </Link>
        <div className="footer-socials">
          <a href={profile.contact.instagram} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
          <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
        </div>
        <div className="footer-options">
          <MotionPreference />
          <button type="button" onClick={() => window.dispatchEvent(new Event("fv-replay-intro"))}>
            Replay experience ↻
          </button>
        </div>
        <span className="footer-copyright">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
