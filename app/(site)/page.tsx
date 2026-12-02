import Image from "next/image";
import Link from "next/link";
import { ItemButton } from "@/components/Cart";
import { Dish } from "@/components/Dish";
import { Badge, Delivery, FindUs } from "@/components/Sections";
import { Wavy } from "@/components/New";
import { BASE_DATE, CAT, cut, eur } from "@/lib/data";

// Big word with food in front of it and the letters' outline over the food (their BUCKET post)
function Word({ word, img, alt, round, className = "" }: { word: string; img: string; alt: string; round?: boolean; className?: string }) {
  return (
    <div className={"word" + (round ? " rd" : "") + (className ? " " + className : "")}>
      <span className="w" aria-hidden="true">
        {word}
      </span>
      <Image src={cut(img)} alt={alt} width={900} height={900} sizes={round ? "(min-width: 900px) min(28vw, 420px), 46vw" : "(min-width: 900px) min(36vw, 520px), 54vw"} preload={!round} />
      <span className="w o" aria-hidden="true">
        {word}
      </span>
    </div>
  );
}

export default function NewHome() {
  const bowls = CAT["ig-bowls"];
  const bucket = CAT["ig-bucket"];
  return (
    <>
      <section className="nhero">
        <div className="core">
          <Wavy amp={18} />
          <div className="top">
            <span className="rib">By the Pile Gate</span>
            <Badge className="hb">
              new
              <br />
              menu
            </Badge>
          </div>
          <Word word="Lalezar" img="bowl-beef" alt="Beef rice bowl with teriyaki sauce" className="hw" />
          <h1>A restaurant by the Pile Gate</h1>
          <p>Rice bowls, crispy chicken and more. On the terrace or at your door.</p>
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
        <h2 id="menu-h">Our menu</h2>
        <p className="lead">Rice bowls from our new menu. Tap a dish to add it to your order.</p>
        <div className="cat">
          <h3>{bowls.name}</h3>
          <div className="grid">
            {bowls.items.map((i) => (
              <Dish key={i.id} item={i} />
            ))}
          </div>
        </div>
        <Link className="b f full" href="/menu">
          See the full menu
        </Link>
      </section>

      <section className="bucket" aria-labelledby="bucket-h">
        <div className="core">
          <Wavy amp={16} />
          <div className="top">
            <p className="new">NEW ITEM</p>
            <Badge className="bb">
              4<br />
              sizes
            </Badge>
          </div>
          <h2 id="bucket-h" className="first">
            Chicken bucket, first time in Dubrovnik
          </h2>
          <Word word="Bucket" img="bucket" alt="Striped bucket full of fried chicken" round />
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
          <p>Bowls, crispy chicken and more on the terrace by the Pile Gate. Open six days a week.</p>
          <Link className="b o" href="#find">
            Find us
          </Link>
        </div>
      </section>

      <Delivery />
      <FindUs id="find" />
    </>
  );
}
