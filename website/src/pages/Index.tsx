// src/pages/Index.tsx
// Redesigned homepage — ported 1:1 from docs/redesign/homepage-reference.html
// (the approved prototype). All markup is scoped under `.adsx` (see styles/home.css)
// so the new cyan/Bricolage design system never leaks into the not-yet-redesigned
// pages. The prototype's vanilla-JS interactions are replicated in one scoped
// useEffect for exact behaviour parity (reveal, count-up, tilt, magnetic buttons,
// how-it-works timeline, live-preview modal, scroll-progress bar, aurora drift,
// hero auto-scroll).

import { useEffect, useId, useReducer, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { useToast } from "@/hooks/use-toast";
import { RedesignNav, RedesignFooter } from "@/components/redesign/RedesignChrome";
import { WHATSAPP, WHATSAPP_HELLO, PHONE_TEL, EMAIL } from "@/lib/site";
import {
  type RegionKey,
  type PlanId,
  REGION_LABELS,
  REGION_ORDER,
  PRICES,
  MAILBOX_PRICE,
  OLD_WAY_QUOTE,
  PAYSTACK_PAGES,
  detectRegion,
  detectRegionFromIp,
  regionReducer,
  formatAmount,
  isUsableContact,
  recordTermsAcceptance,
} from "@/lib/pricing";
import { useBfcacheRestore } from "@/hooks/useBfcacheRestore";
import "@/styles/home.css";

// The hero frame scrolls the whole Baobab homepage, which is 12,998px tall at
// 1000px wide. Rendered, that frame is only 536px across from 1280px viewports
// up, 472px around 1015px, and ~92vw once the layout stacks below 860px — so
// the full-width capture was several times more pixels than any screen asks
// for. These are the same capture downscaled; the browser picks by viewport
// and pixel density (see the srcset/sizes on the <picture> below).
import baobabwinesFull400 from "@/assets/portfolio/baobabwines-full-400.webp";
import baobabwinesFull560 from "@/assets/portfolio/baobabwines-full-560.webp";
import baobabwinesFull400m from "@/assets/portfolio/baobabwines-full-400-m.webp";
import baobabwinesFull560m from "@/assets/portfolio/baobabwines-full-560-m.webp";
import baobabwinesFull800 from "@/assets/portfolio/baobabwines-full-800.webp";
// Portfolio card + feature images: the 1200x1400 masters (kept in the repo as
// the source for regeneration) are cropped to the top slice that .cimg/.fimg
// actually shows (16:10 for cards, the feature box's measured aspect for the
// feature tile) and resized to the rendered sizes measured in the browser —
// see the srcset/sizes below. Never point <img> at the masters directly.
import ranksentinelFeature400 from "@/assets/portfolio/ranksentinel-feature-400.webp";
import ranksentinelFeature800 from "@/assets/portfolio/ranksentinel-feature-800.webp";
import ranksentinelFeature1200 from "@/assets/portfolio/ranksentinel-feature-1200.webp";
import pcquantiCard360 from "@/assets/portfolio/pcquanti-card-360.webp";
import pcquantiCard720 from "@/assets/portfolio/pcquanti-card-720.webp";
import reachrightCard360 from "@/assets/portfolio/reachright-card-360.webp";
import reachrightCard720 from "@/assets/portfolio/reachright-card-720.webp";
import deenesocialCard360 from "@/assets/portfolio/deenesocial-card-360.webp";
import deenesocialCard720 from "@/assets/portfolio/deenesocial-card-720.webp";
import aifocusCard360 from "@/assets/portfolio/aifocus-card-360.webp";
import aifocusCard720 from "@/assets/portfolio/aifocus-card-720.webp";
import jacquichowlesCard360 from "@/assets/portfolio/jacquichowles-card-360.webp";
import jacquichowlesCard720 from "@/assets/portfolio/jacquichowles-card-720.webp";
import baobabwinesCard360 from "@/assets/portfolio/baobabwines-card-360.webp";
import baobabwinesCard720 from "@/assets/portfolio/baobabwines-card-720.webp";
import jincomCard360 from "@/assets/portfolio/jincom-card-360.webp";
import jincomCard720 from "@/assets/portfolio/jincom-card-720.webp";
import baiegoetersCard360 from "@/assets/portfolio/baiegoeters-card-360.webp";
import baiegoetersCard720 from "@/assets/portfolio/baiegoeters-card-720.webp";
// Full-page snapshots for the sites that refuse to load in a frame: the preview
// modal shows these (scrollable) instead of an iframe. Only fetched on open.
import jincomFull from "@/assets/portfolio/jincom-full.webp";
import baiegoetersFull from "@/assets/portfolio/baiegoeters-full.webp";
import jacquichowlesFull from "@/assets/portfolio/jacquichowles-full.webp";

// Three macOS-style traffic-light dots used in browser chrome bars.
const Lights = () => (
  <>
    <span className="d" style={{ background: "#ff5f57" }} />
    <span className="d" style={{ background: "#febc2e" }} />
    <span className="d" style={{ background: "#28c840" }} />
  </>
);

// A card image ships as two widths (360w/720w, 16:10 crop of the master) so
// the <img> can pick the right one via srcset — see the `sizes` attribute
// on the card <img> below for the matching layout math.
type CardImg = { src: string; srcSet: string };

type Project = {
  img: CardImg;
  url: string;
  host: string;
  name: string;
  status: "live" | "soon";
  label: string;
  delay: string;
  /** The site refuses to load in a frame, so the preview shows this full-page snapshot instead. */
  shot?: string;
};

const PROJECTS: Project[] = [
  { img: { src: baobabwinesCard720, srcSet: `${baobabwinesCard360} 360w, ${baobabwinesCard720} 720w` }, url: "https://baobabwines.com", host: "baobabwines.com", name: "Baobab Wines", status: "live", label: "Live", delay: ".05s" },
  { img: { src: pcquantiCard720, srcSet: `${pcquantiCard360} 360w, ${pcquantiCard720} 720w` }, url: "https://pcquanti.co.za", host: "pcquanti.co.za", name: "PC Quanti", status: "live", label: "Live", delay: ".1s" },
  { img: { src: aifocusCard720, srcSet: `${aifocusCard360} 360w, ${aifocusCard720} 720w` }, url: "https://aifocus.work", host: "aifocus.work", name: "AI Focus", status: "live", label: "Live", delay: ".15s" },
  { img: { src: deenesocialCard720, srcSet: `${deenesocialCard360} 360w, ${deenesocialCard720} 720w` }, url: "https://deenesocial.com", host: "deenesocial.com", name: "Deene Social", status: "live", label: "Live", delay: ".2s" },
  { img: { src: jacquichowlesCard720, srcSet: `${jacquichowlesCard360} 360w, ${jacquichowlesCard720} 720w` }, url: "https://jacquichowles.com", host: "jacquichowles.com", name: "Jacqui Chowles", status: "live", label: "Live", delay: ".25s", shot: jacquichowlesFull },
  { img: { src: reachrightCard720, srcSet: `${reachrightCard360} 360w, ${reachrightCard720} 720w` }, url: "https://reachrightmarketing.com", host: "reachrightmarketing.com", name: "ReachRight", status: "live", label: "Live", delay: ".3s" },
  { img: { src: jincomCard720, srcSet: `${jincomCard360} 360w, ${jincomCard720} 720w` }, url: "https://www.jincom.com", host: "jincom.com", name: "Jincom", status: "live", label: "Live", delay: ".35s", shot: jincomFull },
  { img: { src: baiegoetersCard720, srcSet: `${baiegoetersCard360} 360w, ${baiegoetersCard720} 720w` }, url: "https://www.baiegoeters.co.za", host: "baiegoeters.co.za", name: "Baie Goeters", status: "live", label: "Live", delay: ".4s", shot: baiegoetersFull },
];

const FAQS: { q: string; a: string }[] = [
  { q: "How fast can you launch my website?", a: "Most sites are ready in 7 to 14 days, depending on the complexity and how quickly we receive your content." },
  { q: "Do I own the website?", a: "Yes. After your first 12 months, the site's code and files can be transferred to you, so it is yours to keep. While you are subscribed, we host, maintain and look after everything for you." },
  { q: "Can I cancel anytime?", a: "Not in the first 12 months. Our standard plan has a 12-month minimum term, and if you end it early you still owe the remaining months of that term. After that you can cancel in writing, and the website becomes yours to keep or move. An introductory 1-month trial is available by invitation." },
  { q: "What counts as a small content update?", a: "Things like swapping photos, changing text, or adding a new section. Larger redesigns or new pages are scoped separately." },
  { q: "Do you handle hosting and maintenance?", a: "Yes. Hosting, updates and security are all included in your subscription while you are an active client." },
  { q: "Do you provide SEO?", a: "Yes, every plan includes SEO. We also build your site to be found and referenced by AI assistants, not just traditional search engines. Higher plans add ongoing analytics, reporting and performance improvements." },
  { q: "Can my website be found and referenced by AI assistants?", a: "Yes. We build every site with clean, well-structured, clearly written content and schema markup, so it can be indexed and referenced by AI assistants and AI search, like ChatGPT, Claude, Perplexity and Google's AI overviews, not just traditional search engines." },
  { q: "What if I do not have all my content ready?", a: "No problem. We can start the design with placeholder text and images until you send us the real thing." },
];

type Tier = { id: PlanId; name: string; sub: string; pages: string; features: string[]; featured: boolean; delay: string };
const TIERS: Tier[] = [
  { id: "launch", name: "Launch", sub: "Your digital starting point", pages: "Single-page website", features: ["Mobile-friendly design", "Hosting, SSL & backups", "1 small update / month", "2 pro mailboxes at your domain"], featured: false, delay: ".05s" },
  { id: "business", name: "Business", sub: "Grow your online presence", pages: "Up to 5 pages", features: ["Everything in Launch", "Custom branding & styling", "2 small updates / month", "6 pro mailboxes at your domain"], featured: false, delay: ".13s" },
  { id: "premium", name: "Premium", sub: "Advanced features & priority care", pages: "Up to 12 pages", features: ["Everything in Business", "Advanced interactive sections", "Priority support & faster turnaround", "14 pro mailboxes at your domain"], featured: true, delay: ".21s" },
];

const SITE = "https://alldonesites.com";

export default function Index() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  // region-aware pricing + Paystack terms-acceptance flow
  // Default to ZA (primary market) so the prerendered HTML shows rand pricing;
  // the client re-detects the real region on mount.
  const [{ region }, dispatchRegion] = useReducer(regionReducer, { region: "ZA", committed: false });
  const [terms, setTerms] = useState<{ id: PlanId; name: string; region: RegionKey; payLink: string } | null>(null);
  const [termsChecked, setTermsChecked] = useState(false);
  const [termsContact, setTermsContact] = useState("");
  const [termsText, setTermsText] = useState("");
  const [termsFailed, setTermsFailed] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  // Back from Paystack can restore this page from the back/forward cache with
  // `redirecting` still true, which leaves the pop-up's buttons dead.
  useBfcacheRestore(() => setRedirecting(false));

  // The terms pop-up is a modal dialog: focus moves into it when it opens, Tab stays inside
  // it, Escape closes it, and focus goes back to the button that opened it.
  const termsBoxRef = useRef<HTMLDivElement | null>(null);
  const termsOpen = terms !== null;
  useEffect(() => {
    if (!termsOpen) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    termsBoxRef.current?.focus();
    return () => opener?.focus();
  }, [termsOpen]);
  function termsKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") {
      if (!redirecting) setTerms(null);
      return;
    }
    if (e.key !== "Tab") return;
    const items = Array.from(
      e.currentTarget.querySelectorAll<HTMLElement>("a[href], input:not([disabled]), button:not([disabled])"),
    );
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const at = document.activeElement;
    if (e.shiftKey && (at === first || at === e.currentTarget)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && at === last) {
      e.preventDefault();
      first.focus();
    }
  }

  // Browser guess first (instant), then the IP country from Cloudflare, which
  // is what decides: a timezone cannot tell Lagos from Johannesburg pricing.
  // regionReducer ignores both once the visitor has picked or opened checkout.
  useEffect(() => {
    dispatchRegion({ type: "detected", region: detectRegion() });
    const ctrl = new AbortController();
    detectRegionFromIp(ctrl.signal).then((r) => dispatchRegion({ type: "detected", region: r }));
    return () => ctrl.abort();
  }, []);

  // Load the agreement text lazily, only when a plan's terms modal is opened
  // (keeps terms.txt off the initial critical path).
  function openTerms(id: PlanId, name: string) {
    // Checkout has begun: a late IP answer must not change the region under the
    // open modal, or the terms record and the Paystack link would disagree.
    dispatchRegion({ type: "checkoutOpened" });
    if (window.gtag) window.gtag("event", "begin_checkout", { plan: id, region });
    setTerms({ id, name, region, payLink: PAYSTACK_PAGES[region][id] });
    setTermsChecked(false);
    // A failed load is not kept as the agreement's text, so the next opening tries again,
    // and an error status is a failure rather than text to show.
    if (!termsText) {
      setTermsFailed(false);
      const b = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
      fetch(`${b}/terms.txt`)
        .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`terms.txt ${r.status}`))))
        .then(setTermsText)
        .catch(() => setTermsFailed(true));
    }
  }
  async function acceptTerms() {
    if (!terms) return;
    setRedirecting(true);
    await recordTermsAcceptance(terms.id, terms.region, termsContact);
    window.location.href = terms.payLink;
  }

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "All Done Sites",
    url: SITE,
    slogan: "Your website, done for you, for one simple monthly fee",
    description:
      "Done-for-you websites on a simple monthly fee. We design, host, maintain and update your site, and build it to be found by both search engines and AI assistants.",
    sameAs: [],
    logo: `${SITE}/favicon.png`,
  };
  // Local/service-business schema: entity grounding for search + AI (NAP,
  // area served, price range). sameAs is left for the Google Business Profile
  // and social links once they exist.
  const localBizJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "All Done Sites",
    url: SITE,
    image: `${SITE}/og.png`,
    logo: `${SITE}/favicon.png`,
    telephone: "+27 82 222 7457",
    email: "hello@alldonesites.com",
    priceRange: `${formatAmount(region, PRICES[region].launch)} to ${formatAmount(region, PRICES[region].premium)} per month`,
    description:
      "Done-for-you websites for South African small businesses on one simple monthly fee. We design, build, host, maintain and update your site, with no upfront cost.",
    serviceType: "Website design, hosting and maintenance subscription",
    areaServed: ["South Africa", "United States", "United Kingdom", "European Union"],
    sameAs: [],
  };
  // FAQPage schema so the homepage FAQ is eligible for rich results and is easy
  // for AI assistants / answer engines to extract and cite.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  async function onQuoteSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return; // honeypot tripped — silently drop
    setSubmitting(true);
    try {
      const res = await fetch("https://formspree.io/f/mnnbavdj", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("bad response");
      toast({
        title: "Request sent",
        description: "Thanks! We'll reply within 1 business day.",
      });
      if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", "generate_lead", { form: "quote", plan: String(data.get("plan") || "") });
      }
      form.reset();
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please WhatsApp or call us and we'll sort it out.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  // Replicates the prototype's interactions, scoped to this page's DOM subtree.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cleanups: Array<() => void> = [];

    const steps = root.querySelector(".steps");

    // Content is visible by default, so a slow or failed script never leaves a
    // blank section. Once this runs, whatever is on screen is marked as already
    // revealed and only then does .anim hide the rest, ready to animate in. The
    // observer's first callback reports every target at once, with no forced layout.
    const startIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add(e.target === steps ? "play" : "in");
      });
      root.classList.add("anim");
      startIO.disconnect();
    });
    root.querySelectorAll(".reveal, .reveal-fade, .steps").forEach((el) => startIO.observe(el));
    cleanups.push(() => startIO.disconnect());

    // scroll-reveal fade-ups
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revealIO.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    root.querySelectorAll(".reveal, .reveal-fade").forEach((el) => revealIO.observe(el));
    cleanups.push(() => revealIO.disconnect());

    // how-it-works synced loading bar + sequential step pop-in
    if (steps) {
      const howIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              steps.classList.add("play");
              howIO.disconnect();
            }
          });
        },
        { threshold: 0.55 }
      );
      howIO.observe(steps);
      cleanups.push(() => howIO.disconnect());
    }

    // count-up on the "7" stat
    const countUp = (el: Element) => {
      const target = +(el.getAttribute("data-count") || "0");
      let n = 0;
      const t = window.setInterval(() => {
        n += 1;
        el.textContent = String(n);
        if (n >= target) window.clearInterval(t);
      }, 110);
      cleanups.push(() => window.clearInterval(t));
    };
    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            countUp(e.target);
            countIO.unobserve(e.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    root.querySelectorAll("[data-count]").forEach((el) => countIO.observe(el));
    cleanups.push(() => countIO.disconnect());

    // Cursor tilt + magnetic buttons are mouse-only flourishes. Skip them on
    // touch devices, and wire them at idle so they never compete with load.
    const wireHoverEffects = () => {
      if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

      // subtle cursor 3D tilt on cards
      root.querySelectorAll<HTMLElement>(".tilt").forEach((card) => {
        const move = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform =
            "perspective(800px) rotateX(" + (-py * 8).toFixed(2) + "deg) rotateY(" + (px * 8).toFixed(2) + "deg) translateY(-6px) scale(1.02)";
        };
        const leave = () => {
          card.style.transform = "";
        };
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          card.removeEventListener("mousemove", move);
          card.removeEventListener("mouseleave", leave);
        });
      });

      // magnetic CTA buttons
      root.querySelectorAll<HTMLElement>(".btn").forEach((b) => {
        const move = (e: MouseEvent) => {
          const r = b.getBoundingClientRect();
          const x = (e.clientX - (r.left + r.width / 2)) / r.width;
          const y = (e.clientY - (r.top + r.height / 2)) / r.height;
          b.style.transform = "translate(" + (x * 14).toFixed(1) + "px," + (y * 10).toFixed(1) + "px) scale(1.06)";
        };
        const leave = () => {
          b.style.transform = "";
        };
        b.addEventListener("mousemove", move);
        b.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          b.removeEventListener("mousemove", move);
          b.removeEventListener("mouseleave", leave);
        });
      });
    };
    const ric: (cb: () => void) => number =
      (window as unknown as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback ||
      ((cb: () => void) => window.setTimeout(cb, 200));
    const cic: (id: number) => void =
      (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback || window.clearTimeout;
    const idleId = ric(wireHoverEffects);
    cleanups.push(() => cic(idleId));

    // live-site preview modal
    const modal = root.querySelector<HTMLElement>("#vmodal");
    const vframe = root.querySelector<HTMLIFrameElement>("#vframe");
    const vurl = root.querySelector<HTMLAnchorElement>("#vurl");
    const vopen = root.querySelector<HTMLAnchorElement>("#vopen");
    const vclose = root.querySelector<HTMLButtonElement>("#vclose");
    const vshot = root.querySelector<HTMLElement>("#vshot");
    const vimg = root.querySelector<HTMLImageElement>("#vimg");
    const openSite = (url: string, shot?: string | null) => {
      if (!modal || !vframe || !vurl || !vopen || !vshot || !vimg) return;
      // Sites that refuse framing get a scrollable full-page snapshot instead.
      modal.classList.toggle("snap", !!shot);
      if (shot) {
        vimg.src = shot;
        vshot.scrollTop = 0;
      } else vframe.src = url;
      vurl.textContent = url;
      vurl.href = url;
      vopen.href = url;
      modal.classList.add("show");
      document.body.style.overflow = "hidden";
    };
    const closeSite = () => {
      if (!modal || !vframe) return;
      modal.classList.remove("show");
      vframe.src = "";
      if (vimg) vimg.removeAttribute("src");
      document.body.style.overflow = "";
    };
    root.querySelectorAll<HTMLElement>("[data-url]").forEach((c) => {
      const onClick = (ev: MouseEvent) => {
        if ((ev.target as HTMLElement).closest("a")) return;
        const url = c.getAttribute("data-url");
        if (!url) return;
        openSite(url, c.getAttribute("data-shot"));
      };
      c.addEventListener("click", onClick);
      cleanups.push(() => c.removeEventListener("click", onClick));
    });
    if (vclose) {
      vclose.addEventListener("click", closeSite);
      cleanups.push(() => vclose.removeEventListener("click", closeSite));
    }
    if (modal) {
      const onBackdrop = (e: MouseEvent) => {
        if (e.target === modal) closeSite();
      };
      modal.addEventListener("click", onBackdrop);
      cleanups.push(() => modal.removeEventListener("click", onBackdrop));
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSite();
    };
    document.addEventListener("keydown", onKey);
    cleanups.push(() => document.removeEventListener("keydown", onKey));

    // scroll-progress bar (cyan, top edge)
    const sb = document.createElement("div");
    sb.className = "ads-scrollbar";
    document.body.appendChild(sb);
    // Reading scrollHeight inside the scroll handler forced a layout on every
    // frame (PageSpeed attributed ~64ms of forced reflow to it). The document
    // height only changes on resize or a content change, so measure it there
    // instead and keep the handler to a single write, batched into rAF.
    let docRange = 0;
    const measure = () => {
      docRange = document.documentElement.scrollHeight - window.innerHeight;
    };
    let ticking = false;
    const paint = () => {
      ticking = false;
      sb.style.width = (docRange > 0 ? (window.scrollY / docRange) * 100 : 0) + "%";
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(paint);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    // Late-loading images and fonts change the page height after mount.
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
    ro?.observe(document.documentElement);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
      sb.remove();
    });

    // aurora drift behind the hero
    const hero = root.querySelector(".hero");
    if (hero) {
      const a = document.createElement("div");
      a.className = "aurora";
      hero.insertBefore(a, hero.firstChild);
      cleanups.push(() => a.remove());
    }

    // (hero preview auto-scroll is now handled purely in CSS — see .frame img)

    return () => {
      document.body.style.overflow = "";
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="adsx" ref={rootRef}>
      <Seo
        title="Website Subscription From R799/mo | All Done Sites"
        description="Custom-coded websites for South African SMEs — design, hosting, security and updates for one monthly fee from R799/month. No WordPress, no upfront cost."
        jsonLd={[orgJsonLd, localBizJsonLd, faqJsonLd]}
      />

      {/* ===== nav ===== */}
      <RedesignNav />

      {/* ===== hero ===== */}
      <section className="hero">
        <div className="wrap herogrid">
          <div>
            <span className="eyebrow">Done-for-you websites</span>
            <h1 className="h1">
              Your website,
              <br />
              <span className="acc">done for you.</span>
            </h1>
            <p className="lede">
              We design it, host it, and look after it for you, for one simple monthly fee. We build it free to start, and you barely lift a finger. Every site is custom-coded for speed, never built on WordPress or page builders.
            </p>
            <div className="ctarow">
              <a href="#getquote" className="btn lg">Get my free quote</a>
              <a href="#pf" className="ghost desk-only">See our work →</a>
              <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" className="ghost phone-only">WhatsApp us →</a>
            </div>
            <div className="stats">
              <div className="stat">
                <div className="n"><span data-count={7}>7</span></div>
                <div className="l">sites built and maintained</div>
              </div>
              <div className="stat">
                <div className="n">&lt;1s</div>
                <div className="l">average load time</div>
              </div>
              <div className="stat">
                <div className="n">{formatAmount(region, 0)}</div>
                <div className="l">to build your site</div>
              </div>
            </div>
            <div className="hero-ai"><span className="cyandot" />Built to be found by AI, not just Google.</div>
          </div>
          <div className="heroframe-wrap">
            <div className="frame clickable" data-url="https://baobabwines.com">
              <div className="fbar">
                <Lights />
                <span className="u">baobabwines.com</span>
              </div>
              <button className="expand" title="Open preview" aria-label="Open a live preview of baobabwines.com" type="button">⤢</button>
              <picture>
                {/* Stacked layout: the frame is ~92vw (~359 CSS px on a
                    390px phone). Mobile gets its own q50 encodes and stops at
                    560w, so a DPR-2 phone tops out at 176 KB instead of the
                    271 KB 640w file. The image is a slow decorative pan, so
                    ~1.5x density is indistinguishable at q50 while desktop
                    keeps the sharper q68 encodes below. */}
                <source
                  media="(max-width: 860px)"
                  type="image/webp"
                  sizes="92vw"
                  srcSet={`${baobabwinesFull400m} 400w, ${baobabwinesFull560m} 560w`}
                />
                <source
                  type="image/webp"
                  sizes="(max-width: 1279px) 47vw, 536px"
                  srcSet={`${baobabwinesFull400} 400w, ${baobabwinesFull560} 560w, ${baobabwinesFull800} 800w`}
                />
                <img src={baobabwinesFull560} alt="Baobab Wines website preview" decoding="async" />
              </picture>
            </div>
          </div>
        </div>
      </section>

      {/* ===== proof strip ===== */}
      <section className="proof">
        <div className="wrap proofinner">
          <div className="p"><span className="cyandot" /><b>7</b> sites built and maintained</div>
          <div className="p"><span className="cyandot" />Every site is easy to update</div>
          <div className="p"><span className="cyandot" /><b>&lt;1s</b> average load time</div>
          <div className="p"><span className="cyandot" />Hosting and security included</div>
        </div>
      </section>

      {/* ===== problem ===== */}
      <section className="sec prob">
        <div className="wrap reveal">
          <span className="eyebrow kicker">The old way is broken</span>
          <div className="oldway">{OLD_WAY_QUOTE[region]} quotes. 3-month builds. Then you maintain it yourself.</div>
          <div className="flip">There's <span className="acc">a better way.</span></div>
          <p className="lead2">
            Traditional agencies charge a fortune up front, take months, and hand you a site you are then stuck updating yourself. We flipped it: we build your site for free, then run it for you on a flat monthly fee and keep it fast and up to date.
          </p>
        </div>
      </section>

      {/* ===== how it works ===== */}
      <section className="sec gridbg" id="how" style={{ borderTop: "1px solid var(--ads-line)", borderBottom: "1px solid var(--ads-line)" }}>
        <div className="wrap">
          <span className="eyebrow kicker reveal">How it works</span>
          <h2 className="h2 reveal">You barely lift a finger.</h2>
          <div className="steps">
            <div className="progress"><div className="fill" /></div>
            <div className="step" style={{ transitionDelay: "0s" }}>
              <div className="num" style={{ transitionDelay: "0s" }}>01</div>
              <h3>Tell us about your business</h3>
              <p>A quick chat about what you do and the look you want.</p>
            </div>
            <div className="step" style={{ transitionDelay: ".97s" }}>
              <div className="num" style={{ transitionDelay: ".97s" }}>02</div>
              <h3>We design and build it</h3>
              <p>We create a fast, modern, mobile-friendly site and show you a draft.</p>
            </div>
            <div className="step" style={{ transitionDelay: "1.93s" }}>
              <div className="num" style={{ transitionDelay: "1.93s" }}>03</div>
              <h3>You review and approve</h3>
              <p>Ask for changes until you love it, then give it the go-ahead.</p>
            </div>
            <div className="step" style={{ transitionDelay: "2.9s" }}>
              <div className="num" style={{ transitionDelay: "2.9s" }}>04</div>
              <h3>We launch and look after it</h3>
              <p>Hosting, security and updates are all handled for you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== benefits bento ===== */}
      <section className="sec">
        <div className="wrap">
          <span className="eyebrow kicker reveal">Everything included</span>
          <h2 className="h2 reveal">One fee. We handle all of it.</h2>
          <div className="bento">
            <div className="cell big reveal">
              <span className="eyebrow">Simple and predictable</span>
              <h3 style={{ fontSize: "24px", marginTop: "14px" }}>One monthly fee</h3>
              <p style={{ marginTop: "8px", fontSize: "14px" }}>Design, hosting, security, email and updates, all in one subscription. No big bill to get started.</p>
              <div className="big-n">from {formatAmount(region, PRICES[region].launch)}<span style={{ fontSize: "15px", color: "var(--ads-mut)" }}>/mo</span></div>
            </div>
            <div className="cell reveal" style={{ transitionDelay: ".06s" }}>
              <h3>Hosting &amp; security</h3>
              <p>Fast, secure, backed up and monitored.</p>
            </div>
            <div className="cell reveal" style={{ transitionDelay: ".12s" }}>
              <h3>Mobile-friendly</h3>
              <p>Looks great on every screen.</p>
            </div>
            <div className="cell wide reveal" style={{ transitionDelay: ".18s" }}>
              <h3>Free monthly updates</h3>
              <p>Need a change? We make it for you. You never touch the code.</p>
            </div>
            <div className="cell reveal" style={{ transitionDelay: ".24s" }}>
              <h3>SEO &amp; AI-ready</h3>
              <p>Built to rank on Google and be referenced by AI assistants like ChatGPT and Perplexity.</p>
            </div>
            <div className="cell reveal" style={{ transitionDelay: ".3s" }}>
              <h3>Pro email included</h3>
              <p>Mailboxes at your domain.</p>
            </div>
            <div className="cell wide reveal" style={{ transitionDelay: ".36s" }}>
              <h3>Custom-coded, not WordPress</h3>
              <p>Every site is hand-coded, with no page builders or plugin bloat. That means fast load times, strong security, and clean code that Google and AI assistants can read easily.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== portfolio ===== */}
      <section className="sec" id="pf" style={{ borderTop: "1px solid var(--ads-line)" }}>
        <div className="wrap">
          <span className="eyebrow kicker reveal">Recent work</span>
          <h2 className="h2 reveal">Real sites. Real businesses.</h2>
          <p className="lead2 reveal">Open any project to see the live site, scroll around inside it, or open it full screen.</p>

          <div className="feature reveal-fade tilt" data-url="https://ranksentinel.co">
            <div className="fimg">
              <div className="cbar">
                <Lights />
                <span className="u">ranksentinel.co</span>
              </div>
              <img
                src={ranksentinelFeature1200}
                srcSet={`${ranksentinelFeature400} 400w, ${ranksentinelFeature800} 800w, ${ranksentinelFeature1200} 1200w`}
                sizes="(max-width: 860px) calc(100vw - 56px), 645px"
                alt="RankSentinel website preview"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="fbody">
              <div className="lab">Featured project</div>
              <h3>RankSentinel</h3>
              <p>A sharp, technical SaaS site for an SEO rank-tracking tool. Fast, focused, and built to convert sign-ups.</p>
              <div className="tags">
                <span className="tag">SaaS</span>
                <span className="tag">Technical</span>
                <span className="tag">Conversion</span>
              </div>
              <div className="frow">
                <span className="status"><span className="sd live" />Live site</span>
                <span className="ghost">Open preview ⤢</span>
                <a href="https://ranksentinel.co" target="_blank" rel="noopener noreferrer" className="ghost" onClick={(e) => e.stopPropagation()}>Open live ↗</a>
              </div>
            </div>
          </div>

          <div className="pf">
            {PROJECTS.map((p) => (
              <div className="card reveal-fade tilt" data-url={p.url} data-shot={p.shot} style={{ transitionDelay: p.delay }} key={p.name}>
                <div className="cbar">
                  <Lights />
                  <span className="u">{p.host}</span>
                </div>
                <button className="expand" title="Open preview" aria-label={`Open ${p.name}`} type="button">⤢</button>
                <div className="cimg">
                  <img
                    src={p.img.src}
                    srcSet={p.img.srcSet}
                    sizes="(max-width: 520px) 90vw, (max-width: 860px) 45vw, 341px"
                    alt={`${p.name} website preview`}
                    loading="lazy"
                  />
                </div>
                <div className="cmeta">
                  <h4>{p.name}</h4>
                  <span className="status"><span className={`sd ${p.status}`} />{p.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="hint">⤢ Click or tap a project to see the live site.</div>

          <div className="marq">
            <div className="track">
              {[0, 1].map((dup) =>
                ["Baobab Wines", "RankSentinel", "PC Quanti", "AI Focus", "Deene Social", "Jacqui Chowles", "ReachRight", "Jincom", "Baie Goeters"].map((n) => (
                  <span key={`${dup}-${n}`}>{n}</span>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== pricing ===== */}
      <section className="sec gridbg" id="pricing" style={{ borderTop: "1px solid var(--ads-line)", borderBottom: "1px solid var(--ads-line)" }}>
        <div className="wrap">
          <div className="pricetop">
            <div>
              <span className="eyebrow kicker reveal">Simple monthly pricing</span>
              <h2 className="h2 reveal">No big upfront fee. Pick a plan.</h2>
            </div>
            <label className="regionsel reveal">
              <span>Currency</span>
              <select value={region} onChange={(e) => dispatchRegion({ type: "picked", region: e.target.value as RegionKey })} aria-label="Choose your region / currency">
                {REGION_ORDER.map((r) => (
                  <option key={r} value={r}>{REGION_LABELS[r]}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="tiers">
            {TIERS.map((t) => (
              <div className={`tier ${t.featured ? "feat " : ""}reveal`} style={{ transitionDelay: t.delay }} key={t.id}>
                {t.featured && <div className="badge">Most popular</div>}
                <div className="tname">{t.name}</div>
                <div className="tsub">{t.sub}</div>
                <div className="price">{formatAmount(region, PRICES[region][t.id])}<small>/mo</small></div>
                <div className="pages">{t.pages} · 12-month minimum</div>
                <ul>
                  {t.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <button type="button" className={`tbtn ${t.featured ? "solid" : "outl"}`} onClick={() => openTerms(t.id, t.name)}>
                  Get started
                </button>
              </div>
            ))}
          </div>
          <div className="customcard reveal">
            <div>
              <h3>Custom / Enterprise</h3>
              <p>For bigger or bespoke projects (e-commerce, bookings, integrations), we scope a tailored monthly plan.</p>
            </div>
            <Link to="/contact-enterprise/" className="btn">Talk to us</Link>
          </div>
          <p className="pricenote">All plans have a 12-month minimum term. Free build to get started. Hosting, SSL, backups and pro email included. Need separate mailboxes? Add professional mailbox aliases at {formatAmount(region, MAILBOX_PRICE[region])}/month each.</p>
        </div>
      </section>

      {/* ===== faq ===== */}
      <section className="sec" id="faq">
        <div className="wrap">
          <span className="eyebrow kicker reveal">Before you ask</span>
          <h2 className="h2 reveal">Questions, answered.</h2>
          <div className="faq reveal">
            {FAQS.map((item, i) => (
              <Faq key={item.q} q={item.q} a={item.a} defaultOpen={i === 0} />
            ))}
          </div>
          <div className="faqmore">Still have a question? <a href="#getquote">Talk to us →</a></div>
          <div className="faqmore">
            Want to be found by ChatGPT and Google's AI Overviews too? Read our article on{" "}
            <Link to="/articles/ai-search-optimisation-services-and-specialists/">
              AI search optimisation services and specialists
            </Link>
            .
          </div>
        </div>
      </section>

      {/* ===== quote form ===== */}
      <section className="quote" id="getquote">
        <div className="wrap quotegrid">
          <div className="reveal">
            <span className="eyebrow kicker">Get started</span>
            <h2>Ready for a website that's <span className="acc">done for you?</span></h2>
            <p className="qp">Tell us a little about your business and we will send you a free, no-obligation quote. We reply within 1 business day.</p>
            <form className="form" onSubmit={onQuoteSubmit}>
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
              <input type="hidden" name="_subject" value="New quote request — All Done Sites" />
              <div className="frow2">
                <div className="field"><label htmlFor="q-name">Name</label><input id="q-name" name="name" type="text" autoComplete="name" placeholder="Your name" required /></div>
                <div className="field"><label htmlFor="q-company">Company</label><input id="q-company" name="company" type="text" autoComplete="organization" placeholder="Your business" /></div>
              </div>
              <div className="frow2">
                <div className="field"><label htmlFor="q-email">Email</label><input id="q-email" name="email" type="email" autoComplete="email" placeholder="you@business.co.za" required /></div>
                <div className="field"><label htmlFor="q-phone">Phone</label><input id="q-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="072 000 0000" /></div>
              </div>
              <div className="field">
                <label htmlFor="q-plan">Which plan are you interested in?</label>
                <select id="q-plan" name="plan" defaultValue="Not sure yet">
                  <option>Not sure yet</option>
                  <option>Launch</option>
                  <option>Business</option>
                  <option>Premium</option>
                  <option>Custom / Enterprise</option>
                </select>
              </div>
              <div className="field"><label htmlFor="q-msg">Tell us about your business</label><textarea id="q-msg" name="message" placeholder="What you do, and what you'd like from a website." /></div>
              <button className="btn lg formbtn" type="submit" disabled={submitting}>
                {submitting ? "Sending…" : "Send my request"}
              </button>
            </form>
          </div>
          <div className="alts reveal">
            <h3>Prefer to chat?</h3>
            <a className="alt" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <span className="ic">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366" /><path fill="#fff" transform="translate(3.6 3.6) scale(0.7)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
              </span>
              <span><span className="at">WhatsApp us</span><br /><span className="as">Quickest reply, usually same day</span></span>
            </a>
            <a className="alt" href={PHONE_TEL}>
              <span className="ic">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </span>
              <span><span className="at">Call us</span><br /><span className="as">Speak to a real person</span></span>
            </a>
            <a className="alt" href={`mailto:${EMAIL}?subject=Website enquiry`}>
              <span className="ic">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
              </span>
              <span><span className="at">Email us</span><br /><span className="as">We reply within 1 business day</span></span>
            </a>
            <div className="reassure">No upfront cost. We build your site free to start, then it's one simple monthly fee.</div>
          </div>
        </div>
      </section>

      {/* ===== footer ===== */}
      <RedesignFooter />

      {/* ===== live-site preview modal ===== */}
      <div className="vmodal" id="vmodal">
        <div className="vbox">
          <div className="vtop">
            <span className="d" style={{ background: "#ff5f57" }} />
            <span className="d" style={{ background: "#febc2e" }} />
            <span className="d" style={{ background: "#28c840" }} />
            <a className="vurl" id="vurl" href="#" target="_blank" rel="noopener noreferrer">&nbsp;</a>
            <span className="vsnap">Snapshot</span>
            <a className="vbtn solid" id="vopen" href="#" target="_blank" rel="noopener noreferrer">Open live ↗</a>
            <button className="vbtn" id="vclose" type="button">Close ✕</button>
          </div>
          <iframe id="vframe" title="Live site preview" />
          <div className="vshot" id="vshot">
            <img id="vimg" alt="Full-page snapshot of the site" />
          </div>
        </div>
      </div>

      {/* ===== terms-acceptance modal (before Paystack) ===== */}
      {terms && (
        <div className="tmodal" onClick={(e) => { if (e.target === e.currentTarget && !redirecting) setTerms(null); }}>
          <div
            className="tbox"
            ref={termsBoxRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="terms-title"
            tabIndex={-1}
            onKeyDown={termsKeyDown}
          >
            <div className="thead">
              <h3 id="terms-title">All Done Sites Subscription Agreement</h3>
              <p>Please review and accept the agreement before continuing to payment for the {terms.name} plan.</p>
            </div>
            <div className="tbody">
              {termsText ||
                (termsFailed
                  ? "The agreement could not be loaded. Please see the Terms page."
                  : "Loading…")}
            </div>
            <label className="tcontact">
              <span>Your email or WhatsApp number</span>
              <input
                type="text"
                autoComplete="email"
                value={termsContact}
                onChange={(e) => setTermsContact(e.target.value)}
                placeholder="you@business.co.za"
              />
              <small>So we can reach you about your site, or help if the payment does not go through.</small>
            </label>
            <label className="tcheck">
              <input type="checkbox" checked={termsChecked} onChange={(e) => setTermsChecked(e.target.checked)} />
              <span>I have read, understood and agree to be bound by the All Done Sites Subscription Agreement.</span>
            </label>
            <div className="tfoot">
              <button type="button" className="vbtn" onClick={() => setTerms(null)} disabled={redirecting}>Cancel</button>
              <button type="button" className="btn" disabled={!termsChecked || !isUsableContact(termsContact) || redirecting} onClick={acceptTerms}>
                {redirecting ? "Redirecting…" : "Accept & continue to payment"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Faq({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const id = `faq-${useId().replace(/[^A-Za-z0-9_-]/g, "")}`;
  return (
    <div className={`qa${open ? " open" : ""}`}>
      <div
        className="q"
        onClick={() => setOpen((o) => !o)}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-controls={id}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          // Space would otherwise also scroll the page, as it does for any non-button element.
          e.preventDefault();
          setOpen((o) => !o);
        }}
      >
        {q}
        <span className="chev" aria-hidden="true">{open ? "–" : "+"}</span>
      </div>
      <div className="a" id={id}>{a}</div>
    </div>
  );
}
