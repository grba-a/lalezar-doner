import { NewFooter, NewHeader } from "@/components/New";
import "./new.css";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="nw">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <NewHeader />
      <main id="main">{children}</main>
      <NewFooter />
    </div>
  );
}
