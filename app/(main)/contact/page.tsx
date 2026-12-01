import type { Metadata } from "next";
import { Hours, MapFacade, OpenNow, ZipCheck } from "@/components/Chrome";
import { PageHero } from "@/components/Parts";
import { EMAIL, MAPS, PHONE, PHONE_HREF } from "@/lib/data";

export const metadata: Metadata = { title: "Contact", description: "Lalezar Doner, Brsalje 10, 20000 Dubrovnik, by the Pile Gate. Phone 091 613 3468. Open 08–22, Fri–Sat till 23, closed Tuesday." };

export default function Contact() {
  return (
    <>
      <PageHero title="Contact" lede="Right by the Pile Gate, open six days a week." img="burger-chicken" />
      <section className="in ct">
        <div>
          <h2>Visit</h2>
          <p className="big2">
            Brsalje 10
            <br />
            20000 Dubrovnik
          </p>
          <p>
            <a className="tel" href={PHONE_HREF}>
              {PHONE}
            </a>
          </p>
          <p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p>
            <a className="btn dark" href={MAPS} rel="noopener">
              Directions
            </a>
          </p>
        </div>
        <div id="hours">
          <h2>Opening hours</h2>
          <OpenNow />
          <Hours />
        </div>
        <div id="delivery">
          <h2>Delivery area</h2>
          <p className="d">We deliver anywhere in Dubrovnik 20000. Cash on delivery.</p>
          <ZipCheck id="ct-addr" />
        </div>
      </section>
      <section className="in ctmap">
        <MapFacade />
      </section>
    </>
  );
}
