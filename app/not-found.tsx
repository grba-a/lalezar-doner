import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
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
  );
}
