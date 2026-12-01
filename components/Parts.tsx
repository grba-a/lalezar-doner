import Image from "next/image";
import Link from "next/link";
import { EMAIL, MAPS, PHONE, PHONE_HREF, QUOTES, eur, type Item, type Variant } from "@/lib/data";
import { ItemButton } from "./Cart";
import { Hours } from "./Chrome";

export function Footer() {
  return (
    <footer className="ft">
      <img src="/brand/lalezar-logo-gold.svg" alt="Lalezar Doner & Grill" width={130} height={113} loading="lazy" />
      <div>
        Brsalje 10
        <br />
        20000 Dubrovnik
        <br />
        <a href={PHONE_HREF}>{PHONE}</a>
      </div>
      <div>
        Open 08–22, Fri–Sat till 23
        <br />
        Closed Tuesday
      </div>
      <div>
        From the people behind{" "}
        <a href="https://bonsai-sushi-wok.com/" rel="noopener">
          Bonsai Sushi &amp; Wok
        </a>
        <br />© 2026 Lalezar Doner
      </div>
    </footer>
  );
}

export function Rating() {
  return (
    <p className="rating">
      <b>★ 4.6</b> · 350 Google reviews
    </p>
  );
}

export function Quotes() {
  return (
    <div className="quotes">
      {QUOTES.map((q) => (
        <blockquote key={q}>
          “{q}”<cite>Guest review</cite>
        </blockquote>
      ))}
    </div>
  );
}

export function Row({ item }: { item: Item }) {
  return (
    <ItemButton id={item.id} className="row">
      {item.img ? (
        <Image src={`/photos/${item.img}.jpg`} alt="" width={72} height={72} sizes="72px" />
      ) : (
        <span className="txtimg">{item.name}</span>
      )}
      <span className="rt">
        <b>{item.name}</b>
        {item.desc && <small>{item.desc}</small>}
      </span>
      {item.price ? <span className="pr">{eur(item.price)}</span> : <span className="pr na">Price soon</span>}
    </ItemButton>
  );
}

export function Tile({ item }: { item: Item }) {
  return (
    <ItemButton id={item.id} className="tile">
      {item.img ? (
        <span className="ti">
          <Image src={`/photos/${item.img}.jpg`} alt="" fill sizes="(min-width: 900px) 25vw, 50vw" />
        </span>
      ) : (
        <span className="tximg">{item.name}</span>
      )}
      {item.price ? <span className="pp">{eur(item.price)}</span> : null}
      <span className="tt">
        {item.img ? item.name : item.desc ?? "Drink"}
        {!item.price && <small>Price soon</small>}
      </span>
    </ItemButton>
  );
}

export function Find({ variant }: { variant: Variant }) {
  return (
    <div className="find">
      <h2>Find us</h2>
      <p>
        Brsalje 10, 20000 Dubrovnik
        <br />
        Right by the Pile Gate
      </p>
      <p>
        <a className="tel" href={PHONE_HREF}>
          {PHONE}
        </a>
      </p>
      <Hours />
      <p>
        <Link className="btn" href={`/${variant}/contact`}>
          Contact
        </Link>
      </p>
    </div>
  );
}

export function ContactInfo() {
  return (
    <div className="ci">
      <p className="big">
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
        <a className="btn" href={MAPS} rel="noopener">
          Open in Google Maps
        </a>
      </p>
    </div>
  );
}
