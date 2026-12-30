import { SocialStrip } from "@/components/SocialStrip";
import { brand } from "@/lib/brand";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <span>
          © {year} {brand.fullName}. {brand.tagline}
        </span>
        <span>
          <a href="#services">Capabilities</a>
          {" · "}
          <a href="#proof">Proof Sprint</a>
          {" · "}
          <a href={`mailto:${brand.email}`}>Email</a>
        </span>
      </div>
      <SocialStrip />
    </footer>
  );
}
