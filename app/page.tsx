import Image from "next/image";
import Link from "next/link";

// Concept chooser: two directions for the client to compare
export default function Choose() {
  return (
    <main className="choose">
      <img src="/brand/lalezar-logo-gold.svg" alt="Lalezar Doner & Grill" width={160} height={139} />
      <h1>Two concepts</h1>
      <p>Pick one to open it. Both are full sites with menu, ordering demo and contact.</p>
      <div className="pick">
        <Link href="/razanj">
          <span className="pi">
            <Image src="/photos/hero-spit-m.jpg" alt="" fill sizes="(min-width: 700px) 340px, 90vw" priority />
          </span>
          <b>Ražanj</b>
          <small>Cinematic, gold on black, the spit first</small>
        </Link>
        <Link href="/izlog">
          <span className="pi">
            <Image src="/photos/platter.jpg" alt="" fill sizes="(min-width: 700px) 340px, 90vw" priority />
          </span>
          <b>Izlog</b>
          <small>Neon sign, colour blocks, menu as tiles</small>
        </Link>
      </div>
    </main>
  );
}
