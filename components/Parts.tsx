import Image from "next/image";
import Link from "next/link";
import { EMAIL, MAPS, PHONE, PHONE_HREF, ROUND, cut, eur, type Item } from "@/lib/data";
import { ItemButton } from "./Cart";
import { MapFacade, OpenNow } from "./Chrome";

// Same footer on every page (Breakdance: one global footer template)
export function Footer() {
  return (
    <footer className="ft">
      <div className="ft-cta">
        <p>Hungry?</p>
        <Link className="btn gold" href="/menu">
          Order now
        </Link>
      </div>
      <div className="ft-cols">
        <div className="lg">
          <img src="/brand/lalezar-logo-gold.svg" alt="Lalezar Doner & Grill" width={160} height={139} loading="lazy" />
        </div>
        <div>
          <h3>Visit</h3>
          Brsalje 10
          <br />
          20000 Dubrovnik
          <br />
          <a href={MAPS} rel="noopener">
            By the Pile Gate
          </a>
        </div>
        <div>
          <h3>Hours</h3>
          08–22
          <br />
          Fri–Sat till 23
          <br />
          Closed Tuesday
        </div>
        <div>
          <h3>Contact</h3>
          <a href={PHONE_HREF}>{PHONE}</a>
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
      <div className="ft-end">
        <span>© 2026 Lalezar Doner</span>
        <span>
          From the people behind{" "}
          <a href="https://bonsai-sushi-wok.com/" rel="noopener">
            Bonsai Sushi &amp; Wok
          </a>
        </span>
      </div>
    </footer>
  );
}

// Dish card: cut-out on a warm circle, name, price, + (Breakdance: Div + Image + Text, CSS hover)
export function Card({ item }: { item: Item }) {
  return (
    <ItemButton id={item.id} className="card">
      {item.img ? (
        <span className={ROUND.has(item.img) ? "im rd" : "im"}>
          <Image src={cut(item.img)} alt="" fill sizes="(min-width: 900px) 22vw, 45vw" />
        </span>
      ) : (
        <span className="tx">{item.name}</span>
      )}
      <b>{item.name}</b>
      {item.price ? (
        <span className="pr">
          {eur(item.price)}
          <span className="plus" aria-hidden="true">
            +
          </span>
        </span>
      ) : (
        <span className="pr na">Price soon</span>
      )}
    </ItemButton>
  );
}

// Menu and Contact open the same way as Home: big word, cut-out dish, header over it
export function PageHero({ title, lede, img }: { title: string; lede: string; img: string }) {
  return (
    <section className="phero">
      <h1>{title}</h1>
      <span className="pc" aria-hidden="true">
        <Image src={cut(img)} alt="" width={900} height={900} sizes="(min-width: 900px) 32vw, 46vw" priority />
      </span>
      <p className="lede">{lede}</p>
    </section>
  );
}

// Empty on purpose: the Trustindex Google reviews widget goes here in WordPress
export function ReviewsFrame() {
  return <div className="widget">Google reviews widget (Trustindex) goes here</div>;
}

export function Find() {
  return (
    <div className="find">
      <div>
        <h2>Find us</h2>
        <p className="addr">Brsalje 10, by the Pile Gate</p>
        <OpenNow />
        <p>
          <a className="tel" href={PHONE_HREF}>
            {PHONE}
          </a>
        </p>
        <div className="ctas">
          <a className="btn dark" href={MAPS} rel="noopener">
            Directions
          </a>
          <Link className="btn" href="/contact#hours">
            Opening hours
          </Link>
        </div>
      </div>
      <MapFacade />
    </div>
  );
}
