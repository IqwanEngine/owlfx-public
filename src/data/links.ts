/**
 * Single source of truth for external social / community URLs.
 *
 * NOTE: `/my/*`, `/id/*`, `/interested`, `/masterclass_registration`,
 * `/qr/owlalgo` and `/maintenance` are static pages served from /public.
 * Always link to them with a plain <a href>, never react-router's <Link>.
 */

export const LINKS = {
  telegram: "https://t.me/OWLfxPublicChannel",
  tiktok: "https://www.tiktok.com/@wan.owlfx",
  instagram: "https://www.instagram.com/wan.owlfx",
  youtube: "https://www.youtube.com/@owlfx.official",
  tradingViewOwlAlgo: "https://www.tradingview.com/script/2ZIMV08M-OWLALGO/",
  /** Optional loop-video slots. Missing files fall back to the poster visual. */
  videos: {
    owlAlgo: "/videos/owlalgo-loop.mp4",
    roadtour: "/videos/roadtour-loop.mp4",
  },
} as const;

const WHATSAPP_BASE = "https://wasap.my/+60102263677/";

/** WhatsApp careline with a pre-filled message (defaults to the general enquiry). */
export function whatsappLink(
  message = "(Website)Hai, saya nak tahu lebih mendalam tentang OWLFX",
): string {
  return `${WHATSAPP_BASE}${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEFAULT = whatsappLink();

/** Static (non-SPA) destinations. Use with <a href>. */
export const STATIC_PAGES = {
  registerMY: "/my/register",
  registerID: "/id/register",
  ibMY: "/my/ib_development",
  ibID: "/id/ib_development",
  interested: "/interested?action=register",
  masterclass: "/masterclass_registration",
  qrOwlAlgo: "/qr/owlalgo",
} as const;

/** Back-compat aliases for the loop-video slots. */
export const VIDEOS = {
  owlalgoLoop: LINKS.videos.owlAlgo,
  roadtourLoop: LINKS.videos.roadtour,
} as const;
