import type { Metadata } from "next";
import Link from "next/link";
import { NewFooter, NewHeader } from "@/components/New";
import "./(site)/new.css";

export const metadata: Metadata = { title: "Page not found" };

// The root 404 sits outside the (site) group, so it brings the header and footer itself
export default function NotFound() {
  return (
    <div className="nw">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <NewHeader />
      <main id="main" className="nf">
        <h1>Page not found</h1>
        <p>This page is not on the menu.</p>
        <div className="bs">
          <Link className="b f" href="/menu">
            See the menu
          </Link>
          <Link className="b" href="/">
            Home
          </Link>
        </div>
      </main>
      <NewFooter />
    </div>
  );
}
