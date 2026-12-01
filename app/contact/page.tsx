import type { Metadata } from "next";
import Image from "next/image";
import { Hours, ZipCheck } from "@/components/Chrome";
import { ContactInfo } from "@/components/Parts";

export const metadata: Metadata = { title: "Contact", description: "Lalezar Doner, Brsalje 10, 20000 Dubrovnik, by the Pile Gate. Phone 091 613 3468. Open 08–22, Fri–Sat till 23, closed Tuesday." };

export default function Contact() {
  return (
    <>
      <div className="mh in">
        <h1>Contact</h1>
        <p className="lede">Right by the Pile Gate, open six days a week.</p>
      </div>
      <section className="in ct">
        <div>
          <ContactInfo />
          <span className="signpic">
            <Image src="/photos/neon-sign.jpg" alt="The Lalezar sign on our wall" fill sizes="(min-width: 900px) 45vw, 100vw" />
          </span>
        </div>
        <div id="hours">
          <h2>Opening hours</h2>
          <Hours />
        </div>
      </section>
      <section className="in sec">
        <ZipCheck title="Delivery area" />
      </section>
    </>
  );
}
