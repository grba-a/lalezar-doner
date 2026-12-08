import Image from "next/image";
import { BADGE } from "@/components/Sections";
import { BASE_DATE, eur, nb, photo, type Item } from "@/lib/data";

// Words for the orange disc when there is no photo: the dish without its weight or sides,
// short words kept on the line before so "Sandwich or" / "falafel wrap" read as pairs
function discLines(name: string) {
  const words = nb(name.replace(/ \(.*\)$/, "").split(" + ")[0]).split(" ");
  const room = Math.max(7, ...words.map((w) => w.length));
  const lines: string[] = [];
  for (const w of words) {
    const last = lines.length - 1;
    if (last >= 0 && (lines[last] + " " + w).length <= room) lines[last] += " " + w;
    else lines.push(w);
  }
  return lines;
}

// One dish: cut-out photo, the client's photo inside the disc, or its name, on the orange scalloped disc, name, price, the 10.09.2026 price
// Breakdance: a Loop item with an SVG shape, image or heading and two texts
export function Dish({ item, desc }: { item: Item; desc?: boolean }) {
  const grams = item.name.match(/ \((\d+ g)\)$/);
  const name = item.name.replace(/ \(\d+ g\)$/, "");
  // every photo now fills the scalloped disc, whole (not cut out): the client's new photo (by dish id) or the original behind an old cut-out
  const src = item.ph ? photo(item.id) : item.img ? photo(item.img) : null;
  const lines = src ? [] : discLines(name);
  const longest = Math.max(...lines.map((l) => l.length), 1);
  // Noot is about 0.62 em a letter: the longest line fills ~70% of the disc, all lines ~66% of its height
  const fs = `min(${(112 / longest).toFixed(1)}cqi, ${(64 / Math.max(lines.length, 1)).toFixed(1)}cqi, 20cqi)`;
  return (
    <div className="dish">
      <span className="disc" aria-hidden="true">
        {src ? (
          <>
            {/* the photo fills the scalloped shape (mask /scallop.svg = BADGE), an orange rim is drawn on top */}
            <Image className="ph" src={src} alt="" width={900} height={900} sizes="(min-width: 1500px) 300px, (min-width: 900px) calc(24vw - 46px), calc(47vw - 24px)" />
            <svg className="rim" viewBox="2 2 96 96">
              <path d={BADGE} />
            </svg>
          </>
        ) : (
          <>
            <svg viewBox="0 0 100 100">
              <path d={BADGE} />
            </svg>
            <span className="nm" style={{ fontSize: fs }}>
              {lines.map((l, k) => (k ? [<br key={k} />, l] : l))}
            </span>
          </>
        )}
      </span>
      {/* grams stay lower case, as on their menu slides */}
      <b>
        {nb(name)}
        {grams && <span className="u">&nbsp;({grams[1].replace(" ", " ")})</span>}
      </b>
      {desc && item.desc && <span className="ds">{item.desc}</span>}
      <span className="pr">
        <span className="pc">{eur(item.price!)}</span>
      </span>
      {item.base !== undefined && (
        <small>
          Price on {BASE_DATE}: <span className="nw1">{eur(item.base)}</span>
        </small>
      )}
    </div>
  );
}
