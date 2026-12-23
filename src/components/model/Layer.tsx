import type { ReactNode } from "react";
import { layers, type LayerId } from "@/data/model";

/** One layer of the model: its slice of the portrait, enlarged to print dots, and its name set by width. */
export default function Layer({ id, title, lead, children }: { id: LayerId; title: string; lead: string; children: ReactNode }) {
  const layer = layers.find(l => l.id === id)!;
  return (
    <section id={id} className={`layer layer-${id}`} aria-labelledby={`${id}-title`}>
      <div className="band" data-p aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/band-${id}.webp`} width={1920} height={608} alt="" loading="lazy" decoding="async" />
        <p className="band-name">{layer.name}</p>
      </div>
      <header className="layer-head">
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{lead}</p>
      </header>
      {children}
    </section>
  );
}
