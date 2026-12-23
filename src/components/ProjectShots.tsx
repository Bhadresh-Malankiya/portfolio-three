"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { imageDimensions } from "@/data/imageDimensions";

export default function ProjectShots({ images, captions, name, frame }: { images: string[]; captions?: string[]; name: string; frame?: "browser" | "phone" }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const alt = (i: number) => captions?.[i] ?? `${name}, screen ${i + 1}`;
  return (
    <>
      <div className="shots" data-frame={frame}>
        {images.map((src, i) => {
          const size = imageDimensions[src] ?? { w: 1440, h: 900 };
          return (
            <figure key={src}>
              <button type="button" aria-label={`Enlarge: ${alt(i)}`} onClick={() => { setActive(i); dialog.current?.showModal(); }}>
                <Image src={src} alt={alt(i)} width={size.w} height={size.h} priority={i === 0} sizes={frame === "phone" ? "(max-width: 899px) 45vw, 24vw" : i === 0 ? "94vw" : "(max-width: 899px) 92vw, 60vw"} />
              </button>
              {captions?.[i] && <figcaption>{captions[i]}</figcaption>}
            </figure>
          );
        })}
      </div>
      <dialog ref={dialog} className="viewer" aria-label={`${name} screenshot`} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        <Image key={images[active]} src={images[active]} alt={alt(active)} width={imageDimensions[images[active]]?.w ?? 1440} height={imageDimensions[images[active]]?.h ?? 900} sizes="100vw" />
      </dialog>
    </>
  );
}
