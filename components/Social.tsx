import { site } from "@/lib/content";
import { Icon, SOCIAL_LABELS, type SocialKey } from "./icons";

export function socialHref(key: SocialKey, value: string) {
  if (!value) return "";
  if (key === "email") return value.startsWith("mailto:") ? value : `mailto:${value}`;
  return value;
}

/** Social links from content/site.json. Empty values show as "coming soon" instead of a broken link. */
export function SocialLinks({ keys = ["linkedin", "github", "email", "instagram", "facebook"] as SocialKey[] }) {
  return (
    <div className="social">
      {keys.map((k) => {
        const href = socialHref(k, (site.socials as Record<string, string>)[k] || "");
        const I = Icon[k];
        return href ? (
          <a key={k} href={href} target={k === "email" ? undefined : "_blank"} rel={k === "email" ? undefined : "me noopener noreferrer"}>
            <I /> {SOCIAL_LABELS[k]}
          </a>
        ) : (
          <span key={k} title="Link coming soon">
            <I /> {SOCIAL_LABELS[k]} · soon
          </span>
        );
      })}
    </div>
  );
}
