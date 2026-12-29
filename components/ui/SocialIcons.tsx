import { Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2.5" y="9" width="4" height="12" />
      <circle cx="4.5" cy="4.5" r="2" />
    </svg>
  );
}

export function SocialLinks({
  variant = "icon",
  className = "",
  includeEmail = false,
}: {
  variant?: "icon" | "label" | "pill";
  className?: string;
  includeEmail?: boolean;
}) {
  const { instagram, linkedin, email } = profile.contact;

  return (
    <div className={`social-links social-links--${variant} ${className}`}>
      <a
        href={instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Hrithik Syam on Instagram"
        className="social-item"
      >
        <InstagramIcon size={variant === "icon" ? 16 : 15} />
        {variant !== "icon" && (
          <span>{variant === "label" ? "Instagram" : "Follow on Instagram"}</span>
        )}
      </a>

      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect with Hrithik Syam on LinkedIn"
        className="social-item"
      >
        <LinkedInIcon size={variant === "icon" ? 16 : 15} />
        {variant !== "icon" && (
          <span>{variant === "label" ? "LinkedIn" : "Connect on LinkedIn"}</span>
        )}
      </a>

      {includeEmail && email && (
        <a
          href={`mailto:${email}`}
          aria-label={`Email Hrithik Syam at ${email}`}
          className="social-item"
        >
          <Mail size={variant === "icon" ? 16 : 15} aria-hidden="true" />
          {variant !== "icon" && <span>Email</span>}
        </a>
      )}
    </div>
  );
}
