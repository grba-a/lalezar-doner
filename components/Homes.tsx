import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ITEMS, SIGNATURE } from "@/lib/data";
import { ItemButton } from "./Cart";
import { ZipCheck } from "./Chrome";
import { Find, Quotes, Tile } from "./Parts";

function BoxPicture({ cls }: { cls?: string }) {
  const common = { alt: "Hands holding the golden sharing box", quality: 75 };
  const { props: d } = getImageProps({ ...common, src: "/photos/box-d.jpg", width: 1800, height: 1197, sizes: "50vw" });
  const { props: m } = getImageProps({ ...common, src: "/photos/box.jpg", width: 1197, height: 1800, sizes: "100vw" });
  return (
    <picture className={cls}>
      <source media="(min-width: 900px)" srcSet={d.srcSet} sizes="50vw" />
      <img {...m} alt={common.alt} loading="lazy" />
    </picture>
  );
}

export function Home() {
  const tiles = [...SIGNATURE, ITEMS.bk, ITEMS.gw, ITEMS.bu1, ITEMS.f2];
  return (
    <>
      <section className="ihero">
        <div className="top">
          <div className="lay">
            <Image src="/photos/platter.jpg" alt="Wings, chicken, fries and sauces from above" fill priority sizes="(min-width: 900px) 55vw, 100vw" />
            <span className="stk">
              <b>4.6★</b>350 Google
              <br />
              reviews
            </span>
          </div>
          <div className="h1">
            <p className="sub">Döner &amp; Grill · Pile, Dubrovnik</p>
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
          </div>
        </div>
      </section>

      <section className="blk bordo">
        <h2>Straight off the spit</h2>
        <div className="tiles">
          {tiles.map((i) => (
            <Tile key={i.id} item={i} />
          ))}
        </div>
        <p className="more">
          <Link className="btn gold" href="/menu">
            Full menu
          </Link>
        </p>
      </section>

      <section className="blk goldb">
        <div className="boxrow">
          <BoxPicture cls="rounded" />
          <div>
            <h2>One box. Whole table.</h2>
            <p>Döner wraps, crispy chicken, glazed wings, burgers and fries, packed for sharing.</p>
            <ItemButton id="box" className="btn dark">
              See the box
            </ItemButton>
          </div>
        </div>
      </section>

      <section className="blk" id="terrace">
        <h2>Mornings and evenings on the terrace</h2>
        <p className="lede">Coffee from 08:00, cocktails until close.</p>
        <div className="terr2">
          <span>
            <Image src="/photos/friends.jpg" alt="Friends raising a glass at Lalezar" fill sizes="(min-width: 900px) 50vw, 100vw" />
          </span>
          <span>
            <Image src="/photos/coffee.jpg" alt="Morning coffee" fill sizes="(min-width: 900px) 25vw, 100vw" />
          </span>
          <span>
            <Image src="/photos/cocktail.jpg" alt="Spritz" fill sizes="(min-width: 900px) 25vw, 100vw" />
          </span>
        </div>
      </section>

      <section className="blk cream">
        <h2>Guests keep coming back</h2>
        <div className="numbers">
          <div>
            <b>4.6</b>Google · 350
          </div>
          <div>
            <b>4.9</b>Tripadvisor · 77
          </div>
        </div>
        <Quotes />
      </section>

      <section className="blk bordo">
        <div className="boxrow">
          <ZipCheck title="Delivery across Dubrovnik" />
          <span className="rounded teampic">
            <Image src="/photos/team.jpg" alt="The Lalezar crew" fill sizes="(min-width: 900px) 50vw, 100vw" />
          </span>
        </div>
      </section>

      <section className="blk">
        <Find />
      </section>
    </>
  );
}
