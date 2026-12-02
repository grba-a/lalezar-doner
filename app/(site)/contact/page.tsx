import type { Metadata } from "next";
import { Delivery, FindUs } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Contact",
  description: "Lalezar, Brsalje 10, 20000 Dubrovnik, by the Pile Gate. Phone 091 613 3468. Open 08–22, Fri–Sat till 23, closed Tuesday.",
};

export default function ContactPage() {
  return (
    <>
      <section className="mtop" aria-labelledby="contact-h">
        <h1 id="contact-h">Contact</h1>
        <p>Right by the Pile Gate, open six days a week. Eat on the terrace or order to your door.</p>
      </section>
      <FindUs full />
      <Delivery zipId="zip-ct" />
    </>
  );
}
