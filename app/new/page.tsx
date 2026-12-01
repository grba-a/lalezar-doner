import Image from "next/image";
import Link from "next/link";
import { ItemButton } from "@/components/Cart";
import { OpenNow, ZipCheck } from "@/components/Chrome";
import { Wavy } from "@/components/New";
import { BASE_DATE, IG_MENU, MAPS, PHONE, PHONE_HREF, cut, eur, type Item } from "@/lib/data";

// Scalloped sticker, drawn once (Breakdance: SVG image + text on top)
const BADGE = (() => {
  let d = "";
  const n = 12;
  for (let i = 0; i <= n * 8; i++) {
    const a = (i / (n * 8)) * Math.PI * 2;
    const r = 44 + 4 * Math.cos(a * n);
    d += (i ? "L" : "M") + (50 + r * Math.cos(a)).toFixed(2) + " " + (50 + r * Math.sin(a)).toFixed(2);
  }
  return d + "Z";
})();

function Badge({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span className={"badge " + className}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d={BADGE} />
      </svg>
      <span>{children}</span>
    </span>
  );
}

// Big word with food in front of it and the letters' outline over the food (their BUCKET post)
function Word({ word, img, alt, round }: { word: string; img: string; alt: string; round?: boolean }) {
  return (
    <div className={"word" + (round ? " rd" : "")}>
      <span className="w" aria-hidden="true">
        {word}
      </span>
      <Image src={cut(img)} alt={alt} width={900} height={900} sizes="(min-width: 900px) 40vw, 62vw" priority={!round} />
      <span className="w o" aria-hidden="true">
        {word}
      </span>
    </div>
  );
}

// Menu card: the dish on an orange scalloped disc (their sticker shape); no photo = short name in Noot
function Card({ item }: { item: Item }) {
  const grams = item.name.match(/ \((\d+ g)\)$/);
  const name = item.name.replace(/ \(\d+ g\)$/, "");
  return (
    <ItemButton id={item.id} className="dish">
      <span className="disc" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <path d={BADGE} />
        </svg>
        {item.img ? (
          <Image src={cut(item.img)} alt="" width={900} height={900} sizes="(min-width: 1500px) 263px, (min-width: 900px) calc(21vw - 40px), calc(42vw - 21px)" />
        ) : (
          <span className="nm">
            {name
              .replace(" doner", "")
              .split(" ")
              .map((w, k) => (k ? [<br key={k} />, w] : w))}
          </span>
        )}
      </span>
      {/* grams stay lower case, as on their menu slides */}
      <b>
        {name}
        {grams && <span className="u">&nbsp;({grams[1].replace(" ", "\u00a0")})</span>}
      </b>
      <span className="pr">
        <span className="pc">{eur(item.price!)}</span>
        <span className="add" aria-hidden="true">
          +
        </span>
      </span>
      {item.base !== undefined && (
        <small>
          Price on {BASE_DATE}: {eur(item.base)}
        </small>
      )}
    </ItemButton>
  );
}

const PATTERN = (
  <svg className="pat" aria-hidden="true">
    <defs>
      <pattern id="dood" width="150" height="150" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#fffcf3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 40 h44 a22 22 0 0 0 -44 0z M20 48 h44 M22 56 h40 a6 6 0 0 1 -6 8 h-28 a6 6 0 0 1 -6 -8z" />
          <path d="M100 18 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2z" />
          <path d="M96 92 l8 40 h22 l8 -40z M104 92 v-14 M114 92 v-18 M124 92 v-14" />
          <path d="M20 110 q12 -16 24 0 t24 0" />
          <circle cx="62" cy="128" r="4" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#dood)" />
  </svg>
);

export default function NewHome() {
  const [doner, plates, bowls, bucket] = IG_MENU;
  return (
    <>
      <section className="nhero">
        <div className="core">
          <Wavy amp={18} />
          <span className="rib">Lalezar Dubrovnik</span>
          <Word word="Döner" img="wrap-beef" alt="Beef döner wrap, cut in half" />
          <Badge className="hb">
            new
            <br />
            menu
          </Badge>
          <h1>Döner, chicken and a terrace by the Pile Gate</h1>
          <p>Carved off the spit when you order. On the terrace or at your door.</p>
          <div className="bs">
            <Link className="b f" href="#menu">
              Order now
            </Link>
            <Link className="b" href="#find">
              Find us
            </Link>
          </div>
        </div>
      </section>

      <section className="board" id="menu" aria-labelledby="menu-h">
        <h2 id="menu-h">Straight off the spit</h2>
        <p className="lead">Our new menu. Tap a dish to add it to your order.</p>
        {[doner, plates, bowls].map((c) => (
          <div key={c.id} className="cat">
            <h3>{c.name}</h3>
            <div className="grid">
              {c.items.map((i) => (
                <Card key={i.id} item={i} />
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="bucket" aria-labelledby="bucket-h">
        <div className="core">
          <Wavy amp={16} />
          <p className="new">NEW ITEM</p>
          <h2 id="bucket-h" className="first">
            Chicken bucket, first time in Dubrovnik
          </h2>
          <Word word="Bucket" img="bucket" alt="Striped bucket full of fried chicken" round />
          <Badge className="bb">
            4<br />
            sizes
          </Badge>
          <p className="txt">A fried chicken bucket made for sharing. Add some juicy sauces and get ready for some finger-licking goodness.</p>
          <div className="sizes">
            {bucket.items.map((i) => (
              <ItemButton key={i.id} id={i.id} className="size">
                <i>{i.name.replace("Chicken bucket ", "")}</i>
                {eur(i.price!)}
              </ItemButton>
            ))}
          </div>
          <p className="base">
            Price on {BASE_DATE}: {bucket.items.map((i) => eur(i.base!).replace(" €", "")).join(" / ")} €
          </p>
        </div>
      </section>

      <section className="crew" aria-labelledby="crew-h">
        <div className="ph">
          <Image src="/photos/team.jpg" alt="The Lalezar crew in front of the neon sign" fill sizes="(min-width: 900px) 55vw, 100vw" />
          <span className="bub" aria-hidden="true">
            See you
            <br />
            at Pile!
          </span>
        </div>
        <div className="tx">
          <h2 id="crew-h">Hey you,</h2>
          <p className="cap">Come a little closer</p>
          <p>Döner, bowls and crispy chicken on the terrace by the Pile Gate. Open six days a week.</p>
          <Link className="b o" href="#find">
            Find us
          </Link>
        </div>
      </section>

      <div className="bst" />
      <section className="ndeliv" aria-labelledby="deliv-h">
        {PATTERN}
        <div className="nin">
          <h2 id="deliv-h">We bring it to your door</h2>
          <p>Delivery in 20000 Dubrovnik. Cash on delivery, or pick up at Brsalje 10.</p>
          <ZipCheck id="zip-new" />
        </div>
      </section>
      <div className="bst" />

      <section className="nfind" id="find" aria-labelledby="find-h">
        <div>
          <h2 id="find-h">Find us</h2>
          <p className="addr">Brsalje 10, by the Pile Gate</p>
          <OpenNow />
          <p className="hr">Open 08–22, Fri–Sat till 23, closed Tuesday</p>
          <p>
            <a className="tel" href={PHONE_HREF}>
              {PHONE}
            </a>
          </p>
          <div className="bs">
            <a className="b k" href={MAPS} rel="noopener">
              Directions
            </a>
            <a className="b l" href={PHONE_HREF}>
              Call us
            </a>
          </div>
        </div>
        <div className="ph">
          <Image src="/photos/friends.jpg" alt="Friends raising a glass on the terrace" fill sizes="(min-width: 900px) 50vw, 100vw" />
          <Badge className="pb">
            Pile
            <br />
            Gate
          </Badge>
        </div>
      </section>
    </>
  );
}
