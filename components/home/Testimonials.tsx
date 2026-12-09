import Image from "next/image";
import "./testimonials.css";

/**
 * Testimonials, between ROI and Pricing: the claim ("one new case covers
 * the whole year"), then practices that use CaseLink saying so, then the
 * price.
 *
 * Two cards of the locked product glass (.cl-glass, DS step 2) straight
 * on the light page ground, so nothing competes with the words. No
 * artwork or gradient panel behind them: both pulled the eye off the
 * quotes. The glass is the section's one accent.
 *
 * The glass is the section's one accent (DS rule), so the headline has
 * no landing phrase and the rule above each logo is a flat line.
 *
 * Motion: the first card rises in as the section arrives and the second
 * follows a beat later. On hover a card lifts, its glass clears to a
 * brighter frost and the rule above the logo draws out to full width.
 *
 * Quotes are verbatim from the practices. Keep them that way: no edits for
 * voice, and never invent a reviewer name or a rating.
 */
const testimonials = [
  {
    practice: "Northern Virginia Orthodontics",
    logo: {
      src: "/testimonials/northern-virginia-orthodontics-logo.png",
      width: 570,
      height: 134,
    },
    body: [
      "CaseLink has really streamlined our referral process with our partner doctors. It makes it easy to manage and keep track of patient information while keeping everything organized in one place.",
      "The platform is very user-friendly, with a simple, straightforward design that makes it easy for our staff to navigate and use. Our team really enjoys using CaseLink,",
    ],
    highlight: "and it has made the referral process much more efficient for everyone involved.",
  },
  {
    practice: "Costa Dentistry",
    logo: {
      src: "/testimonials/costa-dentistry-logo.png",
      width: 327,
      height: 119,
    },
    body: [
      "CaseLink has completely streamlined how we send and receive patient referrals. It’s incredibly easy to use, and having full visibility into our referral pipeline means nothing slips through the cracks.",
    ],
    highlight: "It’s become an essential part of our day-to-day at Costa Dentistry.",
  },
] as const;

export default function Testimonials() {
  return (
    <section className="tm-sec" aria-labelledby="tm-title">
      <div className="wrap">
        <div className="tm-head reveal">
          <span className="eyebrow">Testimonials</span>
          <h2 id="tm-title">
            Practices on CaseLink,
            <br />
            in their own words.
          </h2>
        </div>

        <div className="tm-grid">
          {testimonials.map((t, i) => (
            // The reveal (and its stagger delay) sits on a wrapper, so the
            // delay never slows the card's own hover.
            <div
              key={t.practice}
              className="tm-cell reveal"
              style={{ transitionDelay: `${0.1 + i * 0.35}s` }}
            >
              <figure className="tm-card cl-glass">
                <span className="tm-q" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="tm-quote">
                  {t.body.map((p, j) => (
                    <p key={j}>
                      {p}
                      {j === t.body.length - 1 ? (
                        <>
                          {" "}
                          <span className="tm-close">{t.highlight}</span>
                        </>
                      ) : null}
                    </p>
                  ))}
                </blockquote>
                <figcaption className="tm-by">
                  <span className="tm-rule" aria-hidden="true" />
                  <Image
                    className="tm-logo"
                    src={t.logo.src}
                    width={t.logo.width}
                    height={t.logo.height}
                    alt={t.practice}
                  />
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
