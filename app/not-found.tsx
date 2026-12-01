import type { Metadata } from "next";
import Link from "next/link";
import { Header, MobileBar } from "@/components/Chrome";
import { Footer } from "@/components/Parts";

export const metadata: Metadata = { title: "Page not found" };

// The root 404 sits outside the route groups, so it brings the live header and footer itself
export default function NotFound() {
  return (
    <div className="s">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <div className="mh in nf">
          <h1>Page not found</h1>
          <p className="lede">This page is not on the menu.</p>
          <div className="ctas">
            <Link className="btn gold" href="/menu">
              See the menu
            </Link>
            <Link className="btn" href="/">
              Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}
