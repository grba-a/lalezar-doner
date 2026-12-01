import type { Metadata } from "next";
import { HomeIzlog, HomeRazanj } from "@/components/Homes";

export const metadata: Metadata = { title: { absolute: "Lalezar Doner | Döner by the Pile Gate, Dubrovnik" } };

export default async function Home({ params }: { params: Promise<{ v: string }> }) {
  const { v } = await params;
  return v === "izlog" ? <HomeIzlog /> : <HomeRazanj />;
}
