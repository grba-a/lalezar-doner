import { Header, MobileBar } from "@/components/Chrome";
import { Footer } from "@/components/Parts";

// The live design: Home, Menu, Contact share one header and footer
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="s">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileBar />
    </div>
  );
}
