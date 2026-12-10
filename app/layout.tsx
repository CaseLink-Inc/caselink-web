import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealInit from "@/components/RevealInit";
import ScrollReset from "@/components/ScrollReset";
import "./globals.css";

// Only the faces the site renders, as WOFF2 (about 134 KB in all, down from
// ten OTF files at about 500 KB). next/font preloads every face listed here,
// and on mobile they competed with the hero for bandwidth (PageSpeed LCP).
// Light is unused. Italic appears only as <em> in articles, so the other
// italics fall back to synthesized slant. Black renders the two weight-800
// headings (.nf-code, .res-featured-body h2).
// preload: false. Five preloads (134 KB) downloaded alongside the
// render-blocking stylesheet and slowed it on mobile, which held back the
// first paint and the hero (PageSpeed LCP). Without preload the faces are
// fetched once the stylesheet is in; text shows in next/font's
// metric-matched fallback until then, so the swap does not shift layout.
const satoshi = localFont({
  variable: "--font-satoshi",
  display: "swap",
  preload: false,
  src: [
    { path: "../public/fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/Satoshi-Italic.woff2", weight: "400", style: "italic" },
    { path: "../public/fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/Satoshi-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/Satoshi-Black.woff2", weight: "900", style: "normal" },
  ],
});

const siteUrl = "https://www.caselink.net";
const siteName = "CaseLink";
// Google Analytics 4 measurement ID for the caselink.net web stream.
const GA_MEASUREMENT_ID = "G-L5HM3LDBHB";
const siteTitle = "CaseLink · Dental Referral Management Platform for Dentists & Specialists";
const siteDescription =
  "HIPAA-compliant dental referral management platform. General dentists and specialists refer to each other, share x-rays, and track every case. Free for GPs.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s · CaseLink",
  },
  description: siteDescription,
  alternates: { canonical: "/" },
  applicationName: siteName,
  keywords: [
    "dental referral management",
    "dental referral management software",
    "dental referral platform",
    "dental referral software",
    "dental referral tracking",
    "dentist to specialist referral network",
    "digital dental referrals",
    "online dental referral system",
    "paperless dental referrals",
    "HIPAA compliant dental referrals",
    "DSO referral management",
    "encrypted dental messaging",
  ],
  authors: [{ name: "CaseLink, Inc.", url: siteUrl }],
  creator: "CaseLink, Inc.",
  publisher: "CaseLink, Inc.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

// JSON-LD lets Google (and AI answer engines) render rich brand info in
// search results — logo, social handles, contact details.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CaseLink, Inc.",
  url: siteUrl,
  email: "support@caselink.net",
  // Square PNG mark. AI answer engines and Google crop the logo to a square
  // tile, and the wide SVG lockup rendered as a cropped "selink" in ChatGPT.
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/logo-square-512.png`,
    width: 512,
    height: 512,
  },
  image: `${siteUrl}/logo-square-512.png`,
  description: siteDescription,
  foundingDate: "2024",
  founders: [
    {
      "@type": "Person",
      name: "Nick Campbell",
      jobTitle: "Co-Founder and CEO",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "124 S Wise St",
    addressLocality: "Arlington",
    addressRegion: "VA",
    postalCode: "22204",
    addressCountry: "US",
  },
  alternateName: "CaseLink",
  slogan: "Your link to better patient care.",
  // The product serves practices anywhere in the US (lib/faqs.ts). The DC
  // metro focus lives on the geo page, not here.
  areaServed: { "@type": "Country", name: "United States" },
  knowsAbout: [
    "Dental referral management",
    "Dentist to specialist referrals",
    "Dental referral tracking",
    "HIPAA compliant dental communication",
    "Dental specialist referral networks",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@caselink.net",
      areaServed: "US",
      availableLanguage: ["English"],
    },
  ],
  sameAs: [
    "https://www.facebook.com/caselink.net",
    "https://www.instagram.com/caselinkinc/",
    "https://www.linkedin.com/company/caselinknet/",
    "https://www.google.com/maps?cid=12643817021776002590",
    "https://www.wikidata.org/wiki/Q142442960",
    "https://www.crunchbase.com/organization/caselink-9795",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  description: siteDescription,
  inLanguage: "en-US",
  publisher: { "@type": "Organization", name: siteName, url: siteUrl },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={satoshi.variable} data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealInit />
        <ScrollReset />

        {/* Google Analytics 4 (gtag.js). lazyOnload: it still records every
            visit, but after the page has loaded, because on mobile its
            195 KB and two long tasks were holding up the page (PageSpeed). */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script id="ga4-init" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>

        {/* LeadConnector CRM tracker (served from the branded
            links.caselink.net subdomain). Reports form submissions into the
            CRM so follow-up sequences start automatically. The tracking ID
            is CaseLink-specific. Do not change it. lazyOnload: the file is
            105 KB unminified and is only needed by the time a form is sent. */}
        <Script
          src="https://links.caselink.net/js/external-tracking.js"
          data-tracking-id="tk_a9be11cdd564409692faee1ea3a35f43"
          strategy="lazyOnload"
        />

        {/* LeadConnector live chat widget ("CaseLink"), answered by the
            CaseLink Intro Booking Bot in the CRM. The setup script runs
            first: fresh chat on every page load, a spin-in for the launcher
            button, and alt text for its logo. The widget itself (about
            120 KB of scripts, plus Ionic CSS and a Poppins font) waits for
            the visitor's first scroll, tap, key or mouse move, or 5 seconds
            after load, so it never competes with first paint (PageSpeed).
            The widget ID is CaseLink-specific. */}
        <Script src="/chat-widget-setup.js" strategy="afterInteractive" />
        <Script id="chat-widget-loader" strategy="afterInteractive">
          {`(function(){var done=false,ev=["scroll","pointerdown","pointermove","keydown","touchstart"];
function load(){if(done)return;done=true;ev.forEach(function(e){removeEventListener(e,load,{passive:true})});
var s=document.createElement("script");s.src="https://widgets.leadconnectorhq.com/loader.js";
s.setAttribute("data-resources-url","https://widgets.leadconnectorhq.com/chat-widget/loader.js");
s.setAttribute("data-widget-id","6ae0d9536118072e0e2c589f");s.async=true;document.body.appendChild(s)}
ev.forEach(function(e){addEventListener(e,load,{passive:true,once:true})});
function later(){setTimeout(load,5000)}
if(document.readyState==="complete")later();else addEventListener("load",later,{once:true})})();`}
        </Script>
      </body>
    </html>
  );
}
