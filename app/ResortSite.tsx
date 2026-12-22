"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent, ReactNode } from "react";
import type { MenuItem, ResortConfig, ResortImage } from "./data/resort";

function Mark({ config, light = false }: { config: ResortConfig; light?: boolean }) {
  const color = light
    ? config.logo?.lightAccentColor || "#DCC394"
    : config.logo?.accentColor || "#B58A49";
  return (
    <svg aria-hidden="true" viewBox="0 0 44 48" fill="none" className="h-10 w-9 shrink-0">
      <path d="M4 36.5 17.8 14l5 8.1 5.4-8.8L40 36.5H4Z" stroke={color} strokeWidth="1.25" />
      <path d="m11.5 36.5 7.8-12.7 3.5 5.4 5.7-9.2 8.1 16.5" stroke={color} strokeWidth=".9" />
      <path d="M22 3.5v5.8m-2.9-2.9h5.8M8 42.5h28" stroke={color} strokeWidth="1.1" />
      <circle cx="22" cy="6.4" r="1.25" fill={color} />
    </svg>
  );
}

function Brand({ config, light = false, compact = false }: { config: ResortConfig; light?: boolean; compact?: boolean }) {
  const wordmarkTop = config.logo?.wordmarkTop || config.brand.shortName || config.brand.name;
  const wordmarkBottom = config.logo?.wordmarkBottom || "INN";
  const compactBottom = config.logo?.compactBottom || "INN";
  return (
    <a href="#home" className="group inline-flex items-center gap-2.5" aria-label="The Paradise Inn home">
      <Mark config={config} light={light} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[15px] tracking-[.15em] ${light ? "text-white" : "text-[#252820]"}`}>{wordmarkTop}</span>
        <span className={`mt-[5px] text-[9px] font-medium tracking-[.42em] ${light ? "text-[#d9c79f]" : "text-[#7b704f]"}`}>{compact ? compactBottom : wordmarkBottom}</span>
      </span>
    </a>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="ml-3 inline-block transition-transform duration-300 group-hover:translate-x-1">{diagonal ? "↗" : "→"}</span>;
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{children}</p>;
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.1, rootMargin: "0px 0px -35px 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${seen ? "is-visible" : ""} ${className}`}>{children}</div>;
}

function LandscapeArt({ image }: { image: ResortImage }) {
  const gradientId = useId().replace(/:/g, "");
  const skyGradient = `art-sky-${gradientId}`;
  const hillGradient = `art-hill-${gradientId}`;
  const waterGradient = `art-water-${gradientId}`;
  const scene = image.scene;
  const sunX = scene === "reservoir" ? 650 : 735;
  const isInterior = scene === "room" || scene === "suite";
  const isDining = scene === "dining";
  const isExterior = scene === "exterior";
  return (
    <svg aria-hidden="true" viewBox="0 0 960 680" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id={skyGradient} x1="0" y1="0" x2="0" y2="1"><stop stopColor={isInterior ? "#b8aa8c" : "#a9b49e"} /><stop offset="1" stopColor={isInterior ? "#ded0b4" : "#d7ccb0"} /></linearGradient>
        <linearGradient id={hillGradient} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#6d806b" /><stop offset="1" stopColor="#394b40" /></linearGradient>
        <linearGradient id={waterGradient} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#7f9b91" /><stop offset="1" stopColor="#334c49" /></linearGradient>
      </defs>
      <rect width="960" height="680" fill={`url(#${skyGradient})`} />
      {!isInterior && <circle cx={sunX} cy="160" r="74" fill="#e8d8b5" opacity=".78" />}
      {isInterior ? (
        <g>
          <rect x="0" y="0" width="960" height="680" fill="#726c5b" opacity=".18" />
          <rect x="300" y="82" width="410" height="360" fill="#2c403a" stroke="#f0e5ca" strokeWidth="18" />
          <rect x="318" y="100" width="374" height="326" fill={`url(#${skyGradient})`} />
          <path d="M318 330 Q420 240 506 320T692 275V426H318Z" fill="#6d806b" />
          <path d="M318 377 Q430 305 535 376T692 352V426H318Z" fill="#43594a" />
          <path d="M505 100V426M318 257H692" stroke="#eadfc7" strokeWidth="12" opacity=".9" />
          <rect y="442" width="960" height="238" fill="#8b765d" />
          <path d="M0 498 Q290 448 500 500T960 476V680H0Z" fill="#6e5c4a" opacity=".45" />
          {scene === "suite" && <><rect x="95" y="354" width="122" height="145" rx="4" fill="#d2c4a8" /><rect x="112" y="369" width="88" height="99" fill="#617665" /><path d="M83 500H229" stroke="#e0d3b6" strokeWidth="12" /></>}
        </g>
      ) : isDining ? (
        <g>
          <rect y="410" width="960" height="270" fill="#5c5547" />
          <path d="M0 450 Q270 405 500 446T960 428V680H0Z" fill="#756753" />
          <ellipse cx="486" cy="444" rx="286" ry="85" fill="#b8a78a" />
          <ellipse cx="486" cy="434" rx="265" ry="66" fill="#e1d4bc" />
          <ellipse cx="485" cy="430" rx="113" ry="41" fill="#f4ead7" stroke="#ba9b63" strokeWidth="3" />
          <circle cx="456" cy="426" r="21" fill="#758467" /><circle cx="490" cy="436" r="19" fill="#b17947" /><circle cx="514" cy="418" r="15" fill="#d7b76f" />
          <path d="M745 300h50v122h-50zm-9 122h68" stroke="#f1e7d2" strokeWidth="7" opacity=".85" />
          <path d="M767 294v-25" stroke="#c6a15b" strokeWidth="3" />
        </g>
      ) : (
        <g>
          <path d="M0 340 170 176l82 85L396 128l204 210 137-170 223 201v311H0Z" fill="#8a9883" opacity=".58" />
          <path d="M0 402 191 248l128 118 168-178 175 192 126-112 172 136v276H0Z" fill="#647865" />
          <path d="M0 468 168 367l132 65 143-135 171 154 135-90 211 101v218H0Z" fill={`url(#${hillGradient})`} />
          {scene === "reservoir" ? (
            <><path d="M0 463 Q187 424 325 463T622 454T960 459V680H0Z" fill={`url(#${waterGradient})`} /><path d="M0 505Q170 479 340 506T680 500T960 511M70 558Q230 535 405 561T760 553" stroke="#c6d0bd" strokeWidth="3" opacity=".35" /></>
          ) : (
            <><path d="M442 680Q485 582 489 514T475 426Q562 466 556 536T625 680Z" fill="#c9b184" opacity=".8" /><path d="M471 680Q514 582 513 522T493 446" stroke="#e6d5ad" strokeWidth="4" fill="none" opacity=".8" /></>
          )}
          {isExterior && <g>
            <rect x="568" y="349" width="250" height="154" fill="#b8a98b" /><path d="M536 354 692 276 850 354Z" fill="#4d5546" />
            <rect x="604" y="390" width="48" height="66" fill="#536759" /><rect x="731" y="390" width="48" height="66" fill="#536759" />
            <path d="M686 503V417q25-38 51 0v86" fill="#705945" />
          </g>}
          {scene === "moments" && <g fill="#e9d9bc" opacity=".95"><circle cx="726" cy="443" r="17"/><path d="M703 510q4-46 23-46t24 46z"/><circle cx="778" cy="451" r="14"/><path d="M758 510q3-39 20-39t22 39z"/></g>}
        </g>
      )}
      <rect width="960" height="680" fill="#1a211d" opacity={scene === "valley" ? ".08" : ".12"} />
    </svg>
  );
}

function ImageFrame({ image, className = "", aspect = "aspect-[4/3]", label = true }: { image: ResortImage; className?: string; aspect?: string; label?: boolean }) {
  return (
    <div className={`visual-frame group relative isolate overflow-hidden ${aspect} ${className}`}>
      {image.src ? <img src={image.src} alt={image.alt} loading={image.src.includes("hero") ? "eager" : "lazy"} fetchPriority={image.src.includes("hero") ? "high" : "auto"} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" /> : <LandscapeArt image={image} />}
      <div className="visual-shade absolute inset-0" />
      {label && !image.src && <span className="placeholder-tag">{image.placeholderLabel}</span>}
    </div>
  );
}

function Icon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "dining") return <svg viewBox="0 0 44 44" {...common}><path d="M11 7v13m5-13v13m-2.5 0v17M32 7v30m0-30c-5 5-7 11-7 17h7" /></svg>;
  if (name === "road") return <svg viewBox="0 0 44 44" {...common}><path d="M9 38 18 6m17 32L26 6M22 9v6m0 7v6m0 7v3" /></svg>;
  if (name === "star") return <svg viewBox="0 0 44 44" {...common}><path d="m22 5 4.8 11 12 .9-9.1 7.8 2.9 11.7L22 30.2l-10.6 6.2 2.9-11.7-9.1-7.8 12-.9L22 5Z" /></svg>;
  return <svg viewBox="0 0 44 44" {...common}><path d="m4 34 12-17 7 9 6-8 11 16H4Z" /><path d="m12 34 9-12 5 6 4-5" /></svg>;
}

function wordIsPlaceholder(value: string) {
  return !value || /add verified|add confirmed|your-email|XXXXXXXX/i.test(value);
}

function phoneHref(value: string) {
  return value && !/X/i.test(value) ? `tel:${value.replace(/[\s()-]/g, "")}` : "";
}

function MenuItemCard({ item, currency }: { item: MenuItem; currency: string }) {
  const price = item.priceInr === null ? "Add price" : new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 0 }).format(item.priceInr);
  const dietary = item.dietary === "vegetarian" ? "VEG" : item.dietary === "nonVegetarian" ? "NON-VEG" : "";
  return (
    <article className="menu-item group">
      <div className="flex items-center gap-3">
        <span className={`dietary-dot ${item.dietary === "vegetarian" ? "dietary-veg" : ""} ${item.dietary === "unconfirmed" ? "dietary-unconfirmed" : ""}`} aria-hidden="true" />
        <h3 className="font-serif text-[22px] text-[#f3ecdd]">{item.name}</h3>
      </div>
      <p className="mt-3 max-w-md text-[13px] leading-6 text-white/55">{item.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[10px] uppercase tracking-[.2em] text-[#d3bd8c]">
        <span>{item.sample ? "Editable sample" : dietary || item.category}</span>
        <span className="text-white/75">{price}</span>
      </div>
    </article>
  );
}

function SignatureDishCarousel({ config }: { config: ResortConfig }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const dishes = config.dining.menu.filter((item) => item.featured);
  if (dishes.length === 0) return null;
  const visibleDishes = Array.from({ length: Math.min(3, dishes.length) }, (_, offset) => dishes[(currentIndex + offset) % dishes.length]);
  const move = (direction: number) => setCurrentIndex((index) => (index + direction + dishes.length) % dishes.length);

  return (
    <section className="signature-block" aria-label="Featured sample dishes">
      <div className="signature-header">
        <div><Eyebrow dark>{config.dining.featuredEyebrow}</Eyebrow><h3 className="signature-heading">{config.dining.featuredHeading}</h3><p className="signature-note">{config.dining.featuredNote}</p></div>
        <div className="signature-controls"><span>{String(currentIndex + 1).padStart(2, "0")} <i>/</i> {String(dishes.length).padStart(2, "0")}</span><button type="button" onClick={() => move(-1)} aria-label="Previous featured dishes">‹</button><button type="button" onClick={() => move(1)} aria-label="Next featured dishes">›</button></div>
      </div>
      <div className="signature-grid" aria-live="polite">
        {visibleDishes.map((item) => <article className="signature-dish" key={item.name}>
          {item.image && <ImageFrame image={item.image} className="signature-image" aspect="aspect-[1.28]" />}
          <div className="signature-dish-copy"><div className="flex items-center justify-between gap-3"><span className="signature-sample">SAMPLE MENU IDEA</span>{item.dietary !== "unconfirmed" && <span className={`signature-dietary ${item.dietary === "vegetarian" ? "signature-veg" : ""}`}>{item.dietary === "vegetarian" ? "VEG" : "NON-VEG"}</span>}</div><h4>{item.name}</h4><p>{item.description}</p><span className="signature-price">{item.priceInr === null ? "Price to be confirmed" : new Intl.NumberFormat("en-IN", { style: "currency", currency: config.rooms.currency || "INR", maximumFractionDigits: 0 }).format(item.priceInr)}</span></div>
        </article>)}
      </div>
    </section>
  );
}

function EnquiryForm({ config }: { config: ResortConfig }) {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [minimumDate, setMinimumDate] = useState("");
  const roomChoices = config.reservation.roomPreferences?.length ? config.reservation.roomPreferences : ["No preference", ...config.rooms.categories.map((room) => room.name)];

  useEffect(() => {
    const today = new Date();
    setMinimumDate(`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    const checkIn = String(values.checkIn || "");
    const checkOut = String(values.checkOut || "");
    if (new Date(checkOut) <= new Date(checkIn)) {
      setStatus("Please choose a check-out date after your check-in date.");
      return;
    }
    setSubmitting(true);
    try {
      if (!config.reservation.endpointUrl) {
        setStatus("This enquiry form is in preview mode. No message was sent and no reservation has been made.");
        return;
      }
      const response = await fetch(config.reservation.endpointUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("The enquiry could not be sent. Please try again or contact the resort directly.");
      form.reset();
      setStatus("Your enquiry was sent. The resort will follow up; this is not a booking confirmation.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "The enquiry could not be sent. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
      <label className="form-field"><span>Guest name <b>*</b></span><input name="guestName" autoComplete="name" placeholder="Your full name" required minLength={2} /></label>
      <label className="form-field"><span>Phone number <b>*</b></span><input name="phone" type="tel" autoComplete="tel" placeholder="+91" required pattern="[+()0-9 -]{7,}" title="Enter a valid phone number" /></label>
      <label className="form-field"><span>Email address</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" /></label>
      <label className="form-field"><span>Number of guests <b>*</b></span><select name="guests" defaultValue="2" required>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option value={n} key={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}</select></label>
      <label className="form-field"><span>Check-in <b>*</b></span><input name="checkIn" type="date" min={minimumDate || undefined} onChange={(event) => setCheckIn(event.target.value)} required /></label>
      <label className="form-field"><span>Check-out <b>*</b></span><input name="checkOut" type="date" min={checkIn || minimumDate || undefined} required /></label>
      <label className="form-field sm:col-span-2"><span>Room preference</span><select name="roomPreference" defaultValue={roomChoices[0]}>{roomChoices.map((room) => <option key={room}>{room}</option>)}</select></label>
      <label className="form-field sm:col-span-2"><span>Anything else we should know?</span><textarea name="message" rows={3} placeholder="Tell us a little about your stay" /></label>
      <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-[11px] leading-5 text-[#747267]">{config.reservation.note}</p>
        <button className="btn-gold group shrink-0" type="submit" disabled={submitting}>{submitting ? "Sending…" : "Send an enquiry"}<Arrow /></button>
      </div>
      <p className="min-h-5 text-[12px] leading-5 text-[#74643f] sm:col-span-2" role="status" aria-live="polite">{status}</p>
    </form>
  );
}

export default function ResortSite({ config }: { config: ResortConfig }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const filteredMenu = useMemo(() => activeCategory === "All" ? config.dining.menu : config.dining.menu.filter((item) => item.category === activeCategory), [activeCategory, config.dining.menu]);
  const galleryImages = config.gallery.images;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    function keydown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") setLightboxIndex((index) => index === null ? null : (index + 1) % galleryImages.length);
      if (event.key === "ArrowLeft") setLightboxIndex((index) => index === null ? null : (index - 1 + galleryImages.length) % galleryImages.length);
    }
    document.addEventListener("keydown", keydown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", keydown);
      document.body.style.overflow = "";
    };
  }, [galleryImages.length, lightboxIndex]);

  function onGalleryKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setLightboxIndex(index);
    }
  }

  const primaryPhone = phoneHref(config.contact.phone);
  const whatsappNumber = config.contact.whatsapp.replace(/\D/g, "");
  const directionsUrl = config.location.directionsUrl || "https://www.google.com/maps/search/?api=1&query=Patratu+Valley%2C+Jharkhand";
  const heroHeading = config.hero.heading.split(/(beauty)/i);

  return (
    <>
      <header className={`site-header fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? "header-scrolled" : "header-at-top"}`}>
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[86px] lg:px-14">
          <Brand config={config} light={!scrolled} />
          <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {config.navigation.map((item) => <a key={item.href} className={`nav-link ${scrolled ? "nav-link-dark" : "nav-link-light"}`} href={item.href}>{item.label}</a>)}
          </nav>
          <a href="#contact" className="btn-nav group hidden md:inline-flex">Reserve your stay<Arrow diagonal /></a>
          <button type="button" className={`mobile-toggle flex xl:hidden ${scrolled ? "text-[#24251f]" : "text-white"}`} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="site-mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={menuOpen ? "menu-line menu-line-top open" : "menu-line menu-line-top"} /><span className={menuOpen ? "menu-line menu-line-bottom open" : "menu-line menu-line-bottom"} />
          </button>
        </div>
        <div id="site-mobile-menu" className={`mobile-menu xl:hidden ${menuOpen ? "mobile-menu-open" : ""}`} aria-hidden={!menuOpen}>
          <nav aria-label="Mobile navigation" className="flex flex-col px-6 pb-7 pt-2">
            {config.navigation.map((item, index) => <a key={item.href} tabIndex={menuOpen ? 0 : -1} className="mobile-nav-link" style={{ transitionDelay: `${index * 35}ms` }} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<span>↗</span></a>)}
            <a href="#contact" tabIndex={menuOpen ? 0 : -1} className="btn-gold mt-5 justify-center" onClick={() => setMenuOpen(false)}>Reserve your stay<Arrow diagonal /></a>
          </nav>
        </div>
      </header>

      <main className="overflow-x-clip bg-[#f8f6f0] text-[#24251f]">
      <section id="home" className="hero-section relative isolate min-h-[720px] h-[100svh] max-h-[1040px] overflow-hidden bg-[#1e2923]">
        <div className="absolute inset-0"><ImageFrame image={config.hero.image} className="h-full w-full" label={false} /></div>
        <div className="hero-gradient absolute inset-0" />
        <div className="hero-grain absolute inset-0" />
        <div className="hero-content relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-7 pt-36 sm:px-10 sm:pb-9 lg:px-20">
          <div className="hero-copy max-w-[1060px]">
            <div className="mb-5 flex items-center gap-4"><span className="h-px w-10 bg-[#d5b777]" /><Eyebrow dark>{config.hero.eyebrow}</Eyebrow></div>
            <h1 className="hero-heading font-serif">{heroHeading.map((part, index) => part.toLowerCase() === "beauty" ? <em className="font-normal text-[#dfc58f]" key={index}>{part}</em> : <span key={index}>{part}</span>)}</h1>
            <p className="hero-description mt-5 max-w-[650px] text-[16px] leading-[1.8] text-white/85">{config.hero.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href="#about" className="btn-gold group">{config.hero.primaryAction}<Arrow /></a>
              <a href="#contact" className="hero-text-link group">Reserve your stay<Arrow diagonal /></a>
            </div>
          </div>
          <div className="hero-bottom-row mt-7">
            <div className="hero-bottom-left"><div className="hero-details">{config.hero.details.map((detail, index) => <p className="hero-detail" key={detail}><span>0{index + 1}</span>{detail}</p>)}</div></div>
            <a href="#about" className="hero-scroll-link"><span>Scroll to explore</span><span className="scroll-cue-line" /></a>
          </div>
        </div>
        {!config.hero.image.src && <span className="hero-image-tag">{config.hero.image.placeholderLabel}</span>}
      </section>

      <div className="brand-ribbon flex min-h-[80px] items-center justify-center gap-5 px-6 text-center sm:gap-8"><span className="ribbon-star">✳</span><p className="font-serif text-[20px] italic tracking-wide sm:text-[24px]">{config.brand.tagline}</p><span className="ribbon-star">✳</span></div>

      <section id="about" className="section-pad bg-[#f8f6f0]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[.98fr_1.02fr] lg:gap-[9%]">
          <Reveal className="relative order-2 lg:order-1">
            <div className="about-frame-wrap"><ImageFrame image={config.about.image} className="about-frame" aspect="aspect-[.88]" /></div>
            <div className="about-image-seal"><Mark config={config} /><span>{config.brand.shortName}</span></div>
            <span className="about-vertical-note">AN OPEN INVITATION TO UNWIND</span>
          </Reveal>
          <Reveal className="order-1 lg:order-2" delay={100}>
            <Eyebrow>{config.about.eyebrow}</Eyebrow>
            <h2 className="section-heading mt-5 max-w-[550px]">{config.about.heading}</h2>
            <div className="gold-divider my-7"><span /></div>
            <p className="max-w-[520px] text-[15px] leading-[1.95] text-[#686960]">{config.about.body}</p>
            <div className="mt-8 grid gap-x-7 gap-y-4 sm:grid-cols-2">
              {config.about.highlights.map((item) => <div key={item} className="flex items-center gap-3 text-[12px] tracking-[.02em] text-[#45473f]"><span className="h-1 w-1 rotate-45 bg-[#b58a49]" />{item}</div>)}
            </div>
            <a href="#destination" className="text-link group mt-9 inline-flex items-center">{config.about.linkLabel}<Arrow diagonal /></a>
          </Reveal>
        </div>
      </section>

      <section id="destination" className="destination-section relative bg-[#202922] text-white">
        <div className="absolute inset-0 opacity-[.08] destination-pattern" />
        <div className="relative mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-32 lg:px-20">
          <Reveal className="grid gap-12 lg:grid-cols-[.78fr_1.22fr] lg:items-end">
            <div><Eyebrow dark>{config.destination.eyebrow}</Eyebrow><h2 className="section-heading section-heading-light mt-5 max-w-[510px]">{config.destination.heading}</h2></div>
            <p className="max-w-[570px] text-[15px] leading-[1.9] text-white/60 lg:justify-self-end">{config.destination.body}</p>
          </Reveal>
          <div className="destination-collage mt-14 grid gap-4 md:mt-20 md:grid-cols-[1.4fr_.9fr] md:items-end md:gap-7">
            <Reveal><div className="relative"><ImageFrame image={config.destination.images[0] || config.hero.image} className="destination-image-main" aspect="aspect-[1.22]"/><div className="image-caption"><span>01 / THE LANDSCAPE</span><span>{config.destination.images[0]?.caption || "Valley views"}</span></div></div></Reveal>
            <Reveal delay={100}><div className="relative md:mb-12"><ImageFrame image={config.destination.images[1] || config.hero.image} className="destination-image-secondary" aspect="aspect-[.92]"/><div className="image-caption"><span>02 / WATER & HILLS</span><span>{config.destination.images[1]?.caption || "Patratu Dam"}</span></div></div></Reveal>
          </div>
          <div className="mt-16 grid divide-y divide-white/15 border-y border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {config.destination.experiences.map((item, index) => <Reveal key={item.number} delay={index * 80} className="destination-detail py-7 md:px-7 md:py-8 first:md:pl-0 last:md:pr-0"><span className="font-serif text-[14px] italic text-[#d7bd85]">{item.number}</span><h3 className="mt-3 font-serif text-[24px]">{item.title}</h3><p className="mt-2 max-w-xs text-[12px] leading-6 text-white/50">{item.description}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section id="stay" className="section-pad bg-[#f8f6f0]">
        <div className="mx-auto max-w-[1240px]">
          <Reveal className="mx-auto max-w-[670px] text-center"><Eyebrow>{config.rooms.eyebrow}</Eyebrow><h2 className="section-heading mt-5">{config.rooms.heading}</h2><p className="mx-auto mt-5 max-w-[590px] text-[13px] leading-7 text-[#74756d]">{config.rooms.description}</p></Reveal>
          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3">
            {config.rooms.categories.map((room, index) => <Reveal key={room.name} delay={index * 90} className="room-card group">
              <ImageFrame image={room.image} className="room-image" aspect="aspect-[1.12]" />
              <div className="room-content">
                <div className="flex items-start justify-between gap-2"><div><span className="sample-label">{room.sample ? "SAMPLE CATEGORY · EDITABLE" : "ROOM CATEGORY"}</span><h3 className="mt-2 font-serif text-[27px]">{room.name}</h3></div><span className="room-index">0{index + 1}</span></div>
                <p className="mt-3 min-h-[48px] text-[12px] leading-6 text-[#77776f]">{room.description}</p>
                <p className="mt-2 min-h-4 text-[9px] uppercase tracking-[.1em] text-[#9b8b68]">{room.amenities.length ? `AMENITIES · ${room.amenities.join(" · ")}` : "Amenities to be confirmed"}</p>
                <div className="mt-5 flex items-center justify-between border-y border-[#e4e0d6] py-3 text-[10px] uppercase tracking-[.12em] text-[#69695f]"><span>{room.capacity ? `Sample capacity · ${room.capacity} guests` : "Capacity to be added"}</span><span>{room.priceInr === null ? "Rate to be added" : `₹${room.priceInr.toLocaleString("en-IN")} / night`}</span></div>
                <div className="mt-5 flex items-center justify-between gap-3"><a href="#contact" className="text-link group inline-flex items-center text-[11px]">View details<Arrow diagonal /></a><a href="#contact" className="room-book group">Enquire<Arrow /></a></div>
              </div>
            </Reveal>)}
          </div>
        </div>
      </section>

      <section id="experiences" className="experience-section bg-[#ece9df]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-24 sm:px-10 sm:py-28 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:px-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start"><Eyebrow>{config.experiences.eyebrow}</Eyebrow><h2 className="section-heading mt-5 max-w-[500px]">{config.experiences.heading}</h2><p className="mt-6 max-w-[400px] text-[14px] leading-7 text-[#73746d]">{config.experiences.description}</p>
            {config.amenities.length > 0 && <div className="mt-10 border-t border-[#cac5b7] pt-5"><Eyebrow>CONFIRMED AMENITIES</Eyebrow><ul className="mt-4 space-y-3">{config.amenities.map((item) => <li className="flex items-start gap-3 text-[13px] text-[#55564e]" key={item.title}><span className="text-[#b58a49]">✳</span><span><b className="font-medium">{item.title}</b><span className="block mt-1 text-[11px] text-[#83837a]">{item.description}</span></span></li>)}</ul></div>}
          </Reveal>
          <div className="experience-list grid sm:grid-cols-2">
            {config.experiences.items.map((item, index) => <Reveal key={item.number} delay={(index % 2) * 100} className={`experience-card ${index % 2 === 0 ? "sm:border-r" : ""} ${index < 2 ? "sm:border-b" : ""}`}><div className="flex items-start justify-between"><div className="experience-icon"><Icon name={item.icon} /></div><span className="font-serif text-[13px] italic text-[#9b875e]">{item.number}</span></div><h3 className="mt-7 font-serif text-[26px]">{item.title}</h3><p className="mt-3 max-w-[290px] text-[12px] leading-6 text-[#76766e]">{item.description}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section id="dining" className="dining-section relative bg-[#1e2822] text-white">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-32 lg:px-20">
        <div className="grid gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start"><div className="relative"><ImageFrame image={config.dining.image} className="dining-image" aspect="aspect-[.94]" /><span className="dining-vertical-caption">A TABLE SET FOR THE MOMENT</span></div><div className="mt-9"><Eyebrow dark>{config.dining.eyebrow}</Eyebrow><h2 className="section-heading section-heading-light mt-5">{config.dining.heading}</h2><p className="mt-5 max-w-[450px] text-[13px] leading-7 text-white/55">{config.dining.description}</p></div></Reveal>
          <div className="lg:pt-5"><div className="menu-category-list" role="tablist" aria-label="Menu categories">{config.dining.categories.map((category) => <button key={category} id={`menu-tab-${category.replace(/\W/g, "-").toLowerCase()}`} role="tab" aria-controls="menu-list" aria-selected={activeCategory === category} onClick={() => setActiveCategory(category)} className={`menu-category ${activeCategory === category ? "menu-category-active" : ""}`}>{category}</button>)}</div>
            <div id="menu-list" role="tabpanel" aria-labelledby={`menu-tab-${activeCategory.replace(/\W/g, "-").toLowerCase()}`} className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2" aria-live="polite">{filteredMenu.map((item) => <MenuItemCard key={`${item.category}-${item.name}`} item={item} currency={config.rooms.currency || "INR"} />)}</div>
            {filteredMenu.length === 0 && <p className="mt-10 text-sm text-white/55">No menu examples in this category yet. Add confirmed items in the resort configuration.</p>}
          </div>
        </div>
        <SignatureDishCarousel config={config} />
        </div>
      </section>

      <section id="gallery" className="section-pad bg-[#f8f6f0]">
        <div className="mx-auto max-w-[1240px]">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><Eyebrow>{config.gallery.eyebrow}</Eyebrow><h2 className="section-heading mt-5">{config.gallery.heading}</h2></div><p className="max-w-[360px] text-[13px] leading-7 text-[#77776f]">{config.gallery.description}</p></Reveal>
          <div className="gallery-grid mt-12 md:mt-16">{galleryImages.map((image, index) => <Reveal key={image.placeholderLabel} delay={(index % 3) * 70} className={`gallery-cell gallery-cell-${index + 1}`}><button type="button" className="gallery-button group" onClick={() => setLightboxIndex(index)} onKeyDown={(event) => onGalleryKey(event, index)} aria-label={`Open image: ${image.caption || image.alt}`}><ImageFrame image={image} className="gallery-image" aspect={index === 0 || index === 4 ? "aspect-[1.15]" : "aspect-[.92]"} /><span className="gallery-caption"><span>{image.caption || image.alt}</span><span className="gallery-plus">+</span></span></button></Reveal>)}</div>
        </div>
      </section>

      <section id="location" className="location-section bg-[#e8e5da]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-24 sm:px-10 sm:py-28 lg:grid-cols-[.76fr_1.24fr] lg:items-center lg:gap-20 lg:px-20">
          <Reveal><Eyebrow>{config.location.eyebrow}</Eyebrow><h2 className="section-heading mt-5">{config.location.heading}</h2><p className="mt-6 text-[14px] leading-7 text-[#707169]">{config.brand.name}<br />{config.brand.location}</p>
            <div className="mt-8 border-t border-[#cec9bb] pt-6"><span className="sample-label">VERIFIED ADDRESS</span><p className="mt-2 text-[13px] text-[#4e5048]">{wordIsPlaceholder(config.location.address) ? "Resort address to be confirmed" : config.location.address}</p></div>
            <div className="mt-7"><span className="sample-label">NEARBY</span><ul className="mt-3 space-y-2">{config.location.nearbyAttractions.map((place) => <li key={place} className="flex gap-3 text-[12px] text-[#606159]"><span className="text-[#a8874f]">↗</span>{place}</li>)}</ul></div>
            <a href={directionsUrl} target="_blank" rel="noreferrer" className="btn-dark group mt-8">Open valley map<Arrow diagonal /></a>
          </Reveal>
          <Reveal delay={90}><div className="location-map relative aspect-[1.28] overflow-hidden">
            {config.location.googleMapsEmbedUrl ? <iframe src={config.location.googleMapsEmbedUrl} title="Map to The Paradise Inn" className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : <div className="map-placeholder absolute inset-0"><div className="map-lines" /><div className="map-hill map-hill-a" /><div className="map-hill map-hill-b" /><div className="map-river" /><div className="map-pin"><span><Mark config={config} /></span></div><div className="map-label"><span className="map-label-dot" />PATRATU VALLEY<br /><small>Resort pin to be set after address verification</small></div><span className="map-coordinates">ILLUSTRATIVE VALLEY MAP<br /><small>Exact resort pin pending</small></span></div>}
          </div></Reveal>
        </div>
      </section>

      <section id="contact" className="section-pad bg-[#f8f6f0]">
        <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[.72fr_1.28fr] lg:gap-24">
          <Reveal><Eyebrow>{config.contact.eyebrow}</Eyebrow><h2 className="section-heading mt-5">{config.contact.heading}</h2><p className="mt-6 max-w-[380px] text-[14px] leading-7 text-[#72736b]">{config.contact.description}</p>
            <div className="contact-detail-list mt-9">
              <div><span>CALL</span>{primaryPhone ? <a href={primaryPhone}>{config.contact.phone}</a> : <p>Phone details to be added</p>}</div>
              <div><span>WHATSAPP</span>{whatsappNumber ? <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">Message the resort ↗</a> : <p>WhatsApp details to be added</p>}</div>
              <div><span>EMAIL</span>{config.contact.email && !wordIsPlaceholder(config.contact.email) ? <a href={`mailto:${config.contact.email}`}>{config.contact.email}</a> : <p>Email details to be added</p>}</div>
              <div><span>CHECK-IN / CHECK-OUT</span><p>{wordIsPlaceholder(config.contact.checkIn) ? "To be confirmed" : config.contact.checkIn} / {wordIsPlaceholder(config.contact.checkOut) ? "To be confirmed" : config.contact.checkOut}</p></div>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">{primaryPhone && <a href={primaryPhone} className="text-link group inline-flex items-center text-[11px]">Call now<Arrow /></a>}{whatsappNumber && <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" className="text-link group inline-flex items-center text-[11px]">WhatsApp us<Arrow diagonal /></a>}<a href={directionsUrl} target="_blank" rel="noreferrer" className="text-link group inline-flex items-center text-[11px]">Directions<Arrow diagonal /></a></div>
          </Reveal>
          <Reveal delay={90} className="reservation-card"><div className="mb-7 flex items-start justify-between gap-4"><div><span className="sample-label">{config.contact.reservationEyebrow}</span><h3 className="mt-2 font-serif text-[30px]">{config.contact.reservationHeading}</h3></div><span className="reservation-spark">✳</span></div><EnquiryForm config={config} /></Reveal>
        </div>
      </section>

      </main>

      <footer className="site-footer bg-[#1e2822] text-white">
        <div className="mx-auto max-w-[1440px] px-6 pb-7 pt-16 sm:px-10 sm:pt-20 lg:px-20">
          <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-[1.2fr_.8fr_.8fr] md:gap-8">
            <div><Brand config={config} light /><p className="mt-6 max-w-[320px] text-[12px] leading-6 text-white/55">{config.brand.description}</p></div>
            <div><span className="footer-label">EXPLORE</span><div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">{config.navigation.map((item) => <a key={item.href} href={item.href} className="footer-link">{item.label}</a>)}</div></div>
            <div><span className="footer-label">SAY HELLO</span><div className="mt-5 space-y-3 text-[12px] text-white/60">{primaryPhone ? <a href={primaryPhone} className="footer-link block">{config.contact.phone}</a> : <p>Contact details to be added</p>}{config.contact.email && !wordIsPlaceholder(config.contact.email) ? <a href={`mailto:${config.contact.email}`} className="footer-link block">{config.contact.email}</a> : null}<a href={directionsUrl} target="_blank" rel="noreferrer" className="footer-link block">Patratu Valley, Jharkhand ↗</a></div>{config.socialLinks.length > 0 && <div className="mt-6 flex flex-wrap gap-4">{config.socialLinks.map((link) => <a key={link.label} className="footer-link" href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div>}</div>
          </div>
          <div className="flex flex-col items-center justify-between gap-5 pt-6 text-center sm:flex-row sm:text-left"><p className="footer-tagline font-serif text-[18px] italic text-[#d6c293]">{config.brand.name} — {config.footer.closingLine}</p><span className="text-[9px] uppercase tracking-[.14em] text-white/40">{config.footer.copyright}</span></div>
        </div>
      </footer>

      {lightboxIndex !== null && galleryImages[lightboxIndex] && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onMouseDown={(event) => { if (event.target === event.currentTarget) setLightboxIndex(null); }}>
        <button className="lightbox-close" type="button" onClick={() => setLightboxIndex(null)} aria-label="Close image viewer">×</button>
        <button className="lightbox-arrow lightbox-prev" type="button" onClick={() => setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length)} aria-label="Previous image">‹</button>
        <div className="lightbox-content"><ImageFrame image={galleryImages[lightboxIndex]} className="lightbox-image" aspect="aspect-[1.35]" label={false} /><p className="mt-4 text-center font-serif text-[20px] text-white">{galleryImages[lightboxIndex].caption || galleryImages[lightboxIndex].alt}</p><p className="mt-2 text-center text-[9px] uppercase tracking-[.2em] text-white/45">{String(lightboxIndex + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}</p></div>
        <button className="lightbox-arrow lightbox-next" type="button" onClick={() => setLightboxIndex((lightboxIndex + 1) % galleryImages.length)} aria-label="Next image">›</button>
      </div>}
    </>
  );
}
