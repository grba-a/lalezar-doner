import { notFound } from "next/navigation";
import { CartProvider } from "@/components/Cart";
import { Header, MobileBar } from "@/components/Chrome";
import { Footer } from "@/components/Parts";
import { VARIANTS, isVariant } from "@/lib/data";

export const generateStaticParams = () => VARIANTS.map((v) => ({ v }));
export const dynamicParams = false;

export default async function VariantLayout({ children, params }: { children: React.ReactNode; params: Promise<{ v: string }> }) {
  const { v } = await params;
  if (!isVariant(v)) notFound();
  return (
    <CartProvider variant={v}>
      <div className={"s " + (v === "izlog" ? "vi" : "vr")}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header variant={v} />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar variant={v} />
      </div>
    </CartProvider>
  );
}
