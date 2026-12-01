import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ITEMS, SIGNATURE, cut } from "@/lib/data";
import { ItemButton } from "./Cart";
import { ZipCheck } from "./Chrome";
import { Card, Find, ReviewsFrame } from "./Parts";

function BoxPicture() {
  const common = { alt: "Hands holding the golden sharing box", quality: 75 };
  const { props: d } = getImageProps({ ...common, src: "/photos/box-d.jpg", width: 1800, height: 1197, sizes: "60vw" });
  const { props: m } = getImageProps({ ...common, src: "/photos/box.jpg", width: 1197, height: 1800, sizes: "100vw" });
  return (
    <picture>
      <source media="(min-width: 900px)" srcSet={d.srcSet} sizes="60vw" />
      <img {...m} alt={common.alt} loading="lazy" />
    </picture>
  );
}

const TERRACE: [string, string, string][] = [
  ["friends", "Evenings with friends", "Friends raising a glass at Lalezar"],
  ["coffee", "Coffee from 08:00", "Morning coffee on the terrace"],
  ["cocktail", "Spritz until close", "A spritz on the terrace"],
  ["team", "The crew behind the spit", "The Lalezar crew in front of the neon sign"],
];

export function Home() {
  const picks = [...SIGNATURE, ITEMS.bk, ITEMS.gw, ITEMS.bu1, ITEMS.f2];
  return (
    <>
      {/* Hero: big word behind a cut-out döner (Breakdance: Section + Heading + Image with negative top margin) */}
      <section className="hero">
        <p className="big" aria-hidden="true">
          Döner
        </p>
        <span className="cut">
          <Image src={cut("wrap-beef")} alt="Beef döner wrap, cut in half" width={900} height={900} sizes="(min-width: 900px) 46vw, 84vw" priority />
        </span>
        <h1>Döner, chicken and a terrace by the Pile Gate</h1>
        <p>Carved off the spit when you order. On the terrace or at your door.</p>
        <div className="ctas">
          <Link className="btn gold" href="/menu">
            Order now
          </Link>
          <Link className="btn" href="/contact">
            Find us
          </Link>
        </div>
      </section>

      <section className="blk bordo">
        <h2>Straight off the spit</h2>
        <div className="cards">
          {picks.map((i) => (
            <Card key={i.id} item={i} />
          ))}
        </div>
        <p className="more">
          <Link className="btn gold" href="/menu">
            Full menu
          </Link>
        </p>
      </section>

      <section className="blk">
        <div className="bento">
          <div className="ph">
            <BoxPicture />
            <div>
              <h2>One box. Whole table.</h2>
              <p>Döner wraps, crispy chicken, glazed wings, burgers and fries, packed for sharing.</p>
              <ItemButton id="box" className="btn gold">
                See the box
              </ItemButton>
            </div>
          </div>
          <div className="t b">
            <Image src={cut("wrap-chicken")} alt="" width={900} height={900} sizes="(min-width: 900px) 16vw, 30vw" />
            Carved off the spit when you order
          </div>
          <div className="t g">
            <Image src={cut("fries-loaded")} alt="" width={900} height={900} sizes="(min-width: 900px) 16vw, 30vw" />
            On the terrace or at your door
          </div>
        </div>
      </section>

      <section className="blk sand" id="terrace">
        <h2>Mornings and evenings on the terrace</h2>
        <p className="lede">Coffee from 08:00, cocktails until close.</p>
        <div className="terr">
          {TERRACE.map(([img, cap, alt]) => (
            <span key={img} tabIndex={0}>
              <Image src={`/photos/${img}.jpg`} alt={alt} fill sizes="(min-width: 900px) 50vw, 80vw" />
              <b>{cap}</b>
            </span>
          ))}
        </div>
      </section>

      <section className="blk">
        <h2>Guests keep coming back</h2>
        <ReviewsFrame />
      </section>

      <section className="blk bordo" id="delivery">
        <div className="deliv">
          <span className="dc" aria-hidden="true">
            <Image src={cut("box")} alt="" width={900} height={900} sizes="(min-width: 900px) 30vw, 70vw" />
          </span>
          <div>
            <h2>We bring it to your door</h2>
            <ul className="facts">
              <li>All of Dubrovnik 20000</li>
              <li>Cash on delivery</li>
              <li>Or pick up at Brsalje 10</li>
            </ul>
            <ZipCheck />
          </div>
        </div>
      </section>

      <section className="blk">
        <Find />
      </section>
    </>
  );
}
