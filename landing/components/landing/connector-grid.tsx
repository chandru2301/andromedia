import { BrandMark, type MarkId } from "@/components/landing/brand-marks";
import { MarqueeTrack } from "@/components/landing/marquee-track";
import { integrationsRow } from "@/lib/site-content";

/**
 * The sources, as a slow marquee of sticker tiles. The list is rendered twice
 * so the loop is seamless; the copy is hidden from assistive tech, and reduced
 * motion stops the track and lets the tiles wrap.
 */
function Tiles({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-6 pr-6 motion-reduce:flex-wrap">
      {integrationsRow.items.map((item) => {
        const id = item.brandId as MarkId;
        const isZoho = id === "zoho";
        return (
          <li
            key={item.brandId}
            className="andro-sticker-sm flex h-20 shrink-0 items-center gap-4 bg-white px-7 transition-transform duration-200 hover:-rotate-2"
          >
            {isZoho ? (
              <BrandMark id={id} title="Zoho" className="block h-7 w-auto" />
            ) : (
              <>
                <BrandMark id={id} className="size-9 shrink-0" />
                <span className="whitespace-nowrap text-2xl font-bold text-ink">{item.name}</span>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function ConnectorGrid() {
  return (
    <section id="integrations" aria-labelledby="integrations-heading" className="scroll-mt-20 overflow-hidden bg-mist pb-24 pt-4 md:pb-32 md:pt-8">
      <div className="andro-container">
        <h2 id="integrations-heading" className="andro-display text-[clamp(2.6rem,6.4vw,6rem)]">
          {integrationsRow.label}
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink">{integrationsRow.note}</p>
      </div>
      {/* Full-bleed row that fades at the screen edges; the track starts on the page margin. */}
      <div className="mt-14 [mask-image:linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)]">
        <div className="andro-container">
          <MarqueeTrack>
            <Tiles />
            <div className="flex motion-reduce:hidden">
              <Tiles hidden />
            </div>
          </MarqueeTrack>
        </div>
      </div>
      <div className="andro-container mt-16">
        <div className="andro-sticker mx-auto max-w-5xl overflow-hidden bg-[#f4f2ec]">
          <Image
            src="/illustrations/source-to-answer.webp"
            alt="Conversations, documents, and tickets flowing into one grounded answer"
            width={1672}
            height={941}
            sizes="(max-width: 1024px) calc(100vw - 2.5rem), 1024px"
            className="andro-art-drift block h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
import Image from "next/image";
