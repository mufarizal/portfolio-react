import { profile } from "../../data/siteData";

export default function Footer() {
  return (
    <footer className="bg-ink py-8 text-center text-sm text-sky/80">
      © {new Date().getFullYear()} {profile.name}
    </footer>
  );
}
