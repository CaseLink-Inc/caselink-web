import Link from "next/link";
import Image from "next/image";
import { Clock } from "@/components/icons";
import {
  type Resource,
  CATEGORY_COLOR,
  formatResourceDate,
} from "@/lib/resources";

export default function ResourceCard({
  r,
  reveal = true,
  headingLevel = 3,
}: {
  r: Resource;
  // 2 on /resources, where the cards sit directly under the page H1; 3 where
  // they sit under a section H2 ("More from the library").
  headingLevel?: 2 | 3;
  // Scroll-reveal animation. Disable inside client-filtered grids, where cards
  // re-render on filter change and the reveal observer never re-observes them
  // (they'd stay invisible until a refresh).
  reveal?: boolean;
}) {
  const Title = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link
      href={`/resources/${r.slug}`}
      className={`res-card${reveal ? " reveal" : ""}`}
    >
      <div
        className="res-thumb"
        style={{ "--accent": CATEGORY_COLOR[r.category] } as React.CSSProperties}
      >
        {r.thumbnail ? (
          <Image
            src={r.thumbnail}
            alt={r.thumbnailAlt ?? ""}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 380px"
            className="res-thumb-img"
          />
        ) : (
          <Image
            src="/logo-mark.svg"
            alt=""
            width={52}
            height={52}
            className="res-thumb-mark"
          />
        )}
        <span className="res-cat">{r.category}</span>
      </div>
      <div className="res-card-body">
        <Title>{r.title}</Title>
        <p>{r.excerpt}</p>
        <div className="res-meta">
          <span>{formatResourceDate(r.date)}</span>
          <i aria-hidden="true">·</i>
          <span className="res-rt">
            <Clock width={12} height={12} />
            {r.readMinutes} min
          </span>
        </div>
      </div>
    </Link>
  );
}
