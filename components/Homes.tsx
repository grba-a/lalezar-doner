import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ITEMS, SIGNATURE } from "@/lib/data";
import { ItemButton } from "./Cart";
import { ZipCheck } from "./Chrome";
import { Find, Quotes, Rating, Row, Tile } from "./Parts";

// One <picture>: phones fetch the portrait spit, desktop the wide shot. Never both.
function SpitHero() {
  const common = { alt: "Our cook carving döner off the spit", quality: 75, priority: true as const };
  const { props: d } = getImageProps({ ...common, src: "/photos/hero-spit-d.jpg", width: 1800, height: 1197, sizes: "100vw" });
  const { props: m } = getImageProps({ ...common, src: "/photos/hero-spit-m.jpg", width: 1197, height: 1800, sizes: "100vw" });
  return (
    <picture>
      <source media="(min-width: 900px)" srcSet={d.srcSet} sizes="100vw" />
      <img {...m} className="hero-img" alt={common.alt} loading="eager" fetchPriority="high" />
    </picture>
  );
}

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

const CATS: [string, string, string][] = [
  ["wrap-beef", "Döner", "doner"],
  ["bowl-beef", "Bowls", "bowls"],
  ["bucket", "Chicken", "chicken"],
  ["burger", "Burgers", "burgers"],
  ["pizza", "Pizza", "pizza"],
  ["fries-loaded", "Sides", "sides"],
];

export function HomeRazanj() {
  return (
    <>
      <section className="hero">
        <SpitHero />
        <div className="tx">
          <h1>Real döner by the Pile Gate</h1>
          <p>Carved off the spit when you order. Eat it on our terrace or have it brought to your door.</p>
          <div className="ctas">
            <Link className="btn gold" href="/razanj/menu">
              Order now
            </Link>
            <Link className="btn" href="/razanj/menu">
              See the menu
            </Link>
          </div>
          <Rating />
        </div>
      </section>

      <div className="orn" aria-hidden="true">
        <img src="/brand/lalezar-emblem-gold.svg" alt="" width={44} height={44} />
      </div>

      <section className="sec in">
        <h2>From the spit</h2>
        <p className="lede">Our combos and bowls. Tap one to add it.</p>
        <div className="grid2">
          {SIGNATURE.map((i) => (
            <Row key={i.id} item={i} />
          ))}
        </div>
      </section>

      <nav className="cats" aria-label="Menu categories">
        {CATS.map(([img, name, id]) => (
          <Link key={id} href={`/razanj/menu#c-${id}`}>
            <Image src={`/photos/${img}.jpg`} alt="" width={120} height={120} sizes="120px" />
            {name}
          </Link>
        ))}
      </nav>

      <section className="sec box">
        <BoxPicture cls="boxpic" />
        <div className="tx">
          <h2>Built for sharing</h2>
          <p>Döner wraps, crispy chicken, glazed wings, burgers and fries in one golden box. Bring friends.</p>
          <ItemButton id="box" className="btn gold">
            See the box
          </ItemButton>
        </div>
      </section>

      <section className="sec" id="terrace">
        <div className="in head">
          <h2>A terrace by the Pile Gate</h2>
          <p className="lede">Coffee from 08:00, cocktails until close.</p>
        </div>
        <div className="terr">
          <span>
            <Image src="/photos/terrace.jpg" alt="Cocktails and food on the terrace" fill sizes="(min-width: 900px) 50vw, 50vw" />
          </span>
          <span>
            <Image src="/photos/coffee.jpg" alt="Morning coffee" fill sizes="(min-width: 900px) 25vw, 50vw" />
          </span>
          <span>
            <Image src="/photos/cocktail.jpg" alt="Spritz on the terrace" fill sizes="(min-width: 900px) 25vw, 50vw" />
          </span>
        </div>
      </section>

      <section className="team">
        <Image src="/photos/team.jpg" alt="The Lalezar crew in front of the neon sign" fill sizes="100vw" />
        <p>The crew behind the spit</p>
      </section>

      <section className="sec in">
        <h2>What guests say</h2>
        <div className="bign">
          <div>
            <b>4.6</b>
            <span>350 Google reviews</span>
          </div>
          <div>
            <b>4.9</b>
            <span>77 Tripadvisor reviews</span>
          </div>
        </div>
        <Quotes />
      </section>

      <section className="sec in">
        <div className="twocol">
          <ZipCheck title="Delivered to your door" />
          <Find variant="razanj" />
        </div>
      </section>
    </>
  );
}

export function HomeIzlog() {
  const tiles = [...SIGNATURE, ITEMS.bk, ITEMS.gw, ITEMS.bu1, ITEMS.f2];
  return (
    <>
      <section className="ihero">
        <p className="neon" aria-label="Lalezar">
          <span aria-hidden="true">
            LAL<span className="e3" />
            ZAR
          </span>
        </p>
        <p className="sub">Döner &amp; Grill · Pile, Dubrovnik</p>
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
            <h1>Döner, chicken and a terrace by the Pile Gate</h1>
            <p>Carved off the spit when you order. On the terrace or at your door.</p>
            <div className="ctas">
              <Link className="btn gold" href="/izlog/menu">
                Order now
              </Link>
              <Link className="btn" href="/izlog/contact">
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
          <Link className="btn gold" href="/izlog/menu">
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
        <Find variant="izlog" />
      </section>
    </>
  );
}
