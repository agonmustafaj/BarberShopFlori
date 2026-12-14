"use client";

import Image from "next/image";
import { ArrowUp, Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { galleryGroups, gallerySets, navLinks, services } from "@/lib/content";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { WhatsAppLink } from "@/components/WhatsAppLink";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE = ["MË SHUMË", "SE NJË PRERJE.", "NJË SHPREHJE", "KARAKTERI."];

export function Site() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ready, setReady] = useState(false);
  const [galleryGroup, setGalleryGroup] = useState(0);
  const [craftDot, setCraftDot] = useState(0);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [viewerZoom, setViewerZoom] = useState(1);
  const [viewerPan, setViewerPan] = useState({ x: 0, y: 0 });
  const craftRowRef = useRef<HTMLDivElement>(null);
  const galleryTouch = useRef<{ x: number; y: number } | null>(null);
  const viewerDrag = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const viewerPinch = useRef<{ distance: number; zoom: number } | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    document.documentElement.classList.toggle("reduced-motion", reduced);
    document.documentElement.classList.toggle("has-cursor", finePointer && !reduced);

    const preloader = root.querySelector<HTMLElement>("[data-preloader]");
    const seen = sessionStorage.getItem("flori-intro") === "1";

    const finishIntro = () => {
      sessionStorage.setItem("flori-intro", "1");
      document.body.classList.remove("is-locked");
      setReady(true);
      ScrollTrigger.refresh();
    };

    if (reduced || seen || !preloader) {
      preloader?.setAttribute("hidden", "");
      finishIntro();
    } else {
      document.body.classList.add("is-locked");
      const logo = preloader.querySelector("[data-logo]");
      const line = preloader.querySelector("[data-preload-line]");
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          gsap.to(preloader, {
            autoAlpha: 0,
            duration: 0.7,
            ease: "power2.inOut",
            onComplete: () => {
              preloader.setAttribute("hidden", "");
              finishIntro();
            },
          });
        },
      });
      tl.fromTo(
        logo,
        { autoAlpha: 0, y: 18, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.9 },
      )
        .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.7 }, "-=0.35")
        .to({}, { duration: 0.35 });
    }

    let lenis: Lenis | null = null;
    let ticker: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        touchMultiplier: 1.1,
      });
      lenis.on("scroll", ScrollTrigger.update);
      ticker = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-hero-line], [data-hero-fade], [data-reveal]", {
          clearProps: "all",
          autoAlpha: 1,
          y: 0,
        });
        return;
      }

      const heroLines = root.querySelectorAll("[data-hero-line] span");
      gsap.fromTo(
        heroLines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.15,
          stagger: 0.08,
          ease: "power4.out",
          delay: seen ? 0.05 : 1.7,
        },
      );
      gsap.fromTo(
        "[data-hero-fade]",
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          delay: seen ? 0.2 : 2.05,
        },
      );
      gsap.fromTo(
        "[data-hero-media]",
        { scale: 1.12 },
        { scale: 1, duration: 2.4, ease: "power2.out" },
      );
      gsap.to("[data-hero-media]", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(12% 12% 12% 12%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const depth = Number(el.dataset.parallax || "12");
        gsap.to(el, {
          yPercent: depth,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      gsap.fromTo(
        "[data-service]",
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-services]",
            start: "top 78%",
          },
        },
      );
    }, root);

    const cursor = root.querySelector<HTMLElement>("[data-cursor]");
    const onMove = (event: PointerEvent) => {
      if (!cursor) return;
      cursor.classList.add("is-ready");
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      const target = event.target as HTMLElement | null;
      const interactive = Boolean(target?.closest("a, button"));
      cursor.classList.toggle("is-active", interactive);
    };

    const magnets = Array.from(root.querySelectorAll<HTMLElement>("[data-magnetic='true']"));
    const magnetMove = (event: PointerEvent) => {
      const el = event.currentTarget as HTMLElement;
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.18, y: y * 0.18, duration: 0.35, ease: "power3.out" });
    };
    const magnetLeave = (event: PointerEvent) => {
      gsap.to(event.currentTarget as HTMLElement, {
        x: 0,
        y: 0,
        duration: 0.45,
        ease: "power3.out",
      });
    };

    if (finePointer && !reduced) {
      window.addEventListener("pointermove", onMove);
      magnets.forEach((el) => {
        el.addEventListener("pointermove", magnetMove);
        el.addEventListener("pointerleave", magnetLeave);
      });
    }

    const onAnchor = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest("a[href^='#']");
      if (!(link instanceof HTMLAnchorElement)) return;
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!(target instanceof HTMLElement)) return;
      event.preventDefault();
      setMenuOpen(false);
      if (lenis) lenis.scrollTo(target, { offset: -12 });
      else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    };
    root.addEventListener("click", onAnchor);

    const videos = Array.from(root.querySelectorAll("video"));
    if (reduced) {
      videos.forEach((video) => {
        video.pause();
        video.removeAttribute("autoplay");
      });
    }

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("click", onAnchor);
      magnets.forEach((el) => {
        el.removeEventListener("pointermove", magnetMove);
        el.removeEventListener("pointerleave", magnetLeave);
      });
      if (ticker) gsap.ticker.remove(ticker);
      lenis?.destroy();
      document.body.classList.remove("is-locked");
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-locked", menuOpen || viewerIndex !== null);
  }, [menuOpen, viewerIndex]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const craftCards = galleryGroups.flatMap((group) =>
    group.items.map((item) => ({ group: group.label, item })),
  );
  const craftPages = Math.max(1, Math.ceil(craftCards.length / 5));
  const activeGroup = gallerySets[galleryGroup];

  const scrollCraft = (direction: -1 | 1) => {
    const row = craftRowRef.current;
    if (!row) return;
    row.scrollBy({ left: direction * row.clientWidth, behavior: "smooth" });
  };

  const stepGallery = (direction: -1 | 1) => {
    setGalleryGroup((current) => {
      const next = current + direction;
      if (next < 0) return gallerySets.length - 1;
      if (next >= gallerySets.length) return 0;
      return next;
    });
  };

  const viewerItems = craftCards.map(({ item }) => item);

  const openViewer = (src: string) => {
    const index = viewerItems.findIndex((item) => item.src === src);
    if (index < 0) return;
    setViewerIndex(index);
    setViewerZoom(1);
    setViewerPan({ x: 0, y: 0 });
  };

  const closeViewer = () => {
    setViewerIndex(null);
    setViewerZoom(1);
    setViewerPan({ x: 0, y: 0 });
  };

  const stepViewer = (direction: -1 | 1) => {
    setViewerIndex((current) => {
      if (current === null) return current;
      const next = current + direction;
      if (next < 0) return viewerItems.length - 1;
      if (next >= viewerItems.length) return 0;
      return next;
    });
    setViewerZoom(1);
    setViewerPan({ x: 0, y: 0 });
  };

  const changeZoom = (direction: -1 | 1) => {
    setViewerZoom((current) => {
      const next = Math.min(3, Math.max(1, Number((current + direction * 0.5).toFixed(1))));
      if (next === 1) setViewerPan({ x: 0, y: 0 });
      return next;
    });
  };

  useEffect(() => {
    if (viewerIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowRight") stepViewer(1);
      if (event.key === "ArrowLeft") stepViewer(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewerIndex, stepViewer]);

  return (
    <div ref={rootRef} className={ready ? "site is-ready" : "site"}>
      <a className="skip-link" href="#main">
        Kalo te përmbajtja
      </a>

      <div className="preloader" data-preloader>
        <p className="preloader-kicker">Barber Shop Flori</p>
        <div className="preloader-logo" data-logo>
          <Image
            src="/media/logo-clear.webp"
            alt="Barbershop Flori"
            width={210}
            height={302}
            preload
          />
        </div>
        <span className="preloader-line" data-preload-line />
      </div>

      <div className="cursor" data-cursor aria-hidden="true" />

      <header className={scrolled || menuOpen ? "nav is-solid" : "nav"}>
        <a className="wordmark" href="#top" aria-label="Barber Shop Flori, kthehu në krye">
          FLORI
        </a>
        <nav className="nav-links" aria-label="Kryesore">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <WhatsAppLink className="nav-book" magnetic>
          Rezervo
        </WhatsAppLink>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
          <span className="sr-only">{menuOpen ? "Mbyll menunë" : "Hap menunë"}</span>
        </button>
      </header>

      <div id="mobile-menu" className={menuOpen ? "mobile-menu is-open" : "mobile-menu"} hidden={!menuOpen}>
        <nav aria-label="Menuja në celular">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <WhatsAppLink className="btn btn-gold">Rezervo në WhatsApp</WhatsAppLink>
        </nav>
      </div>

      <main id="main">
        <section className="hero" id="top" data-hero>
          <div className="hero-media" data-hero-media>
            <Image
              className="hero-photo"
              src="/media/hero-chair.webp"
              alt="Pamje bardh e zi e ambientit të Barber Shop Flori, me karrigen e berberit në plan të parë"
              fill
              preload
              sizes="100vw"
            />
          </div>
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow" data-hero-fade>
              Arti i kujdesit
            </p>
            <h1>
              {HEADLINE.map((line) => (
                <span className="hero-line" data-hero-line key={line}>
                  <span>{line}</span>
                </span>
              ))}
            </h1>
            <p className="hero-support" data-hero-fade>
              Precizion, mjeshtëri dhe stil personal. Përjeto kujdesin me Florent
              Pergjokaj në Barber Shop Flori.
            </p>
            <div className="hero-actions" data-hero-fade>
              <WhatsAppLink className="btn btn-gold" magnetic>
                Rezervo terminin
              </WhatsAppLink>
              <a className="btn btn-ghost" href="#experience">
                Zbulo përvojën
              </a>
            </div>
          </div>
          <a className="scroll-cue" href="#introduction" data-hero-fade>
            <span>Poshtë</span>
            <i />
          </a>
        </section>

        <section className="intro" id="introduction">
          <div className="intro-photo" data-clip>
            <Image
              src="/media/photo-03.webp"
              alt="Florent Pergjokaj duke prerë flokët në Barber Shop Flori"
              width={734}
              height={1400}
              sizes="(max-width: 900px) 100vw, 52vw"
              className="full-photo"
            />
          </div>
          <div className="intro-copy">
            <p className="eyebrow" data-reveal>
              Barber Shop Flori
            </p>
            <h2 data-reveal>Ku mjeshtria takon karakterin.</h2>
            <p data-reveal>
              Në Barber Shop Flori, çdo detaj ka rëndësi. Nga prerjet e sakta te mjekrat e
              formësuara me kujdes, fokusi është te stili personal, cilësia dhe vëmendja ndaj detajit.
            </p>
            <div className="intro-portrait" data-reveal>
                <Image
                  src="/media/photo-11.webp"
                  alt="Portret i Florent Pergjokaj"
                  width={1050}
                  height={1400}
                  sizes="(max-width: 900px) 46vw, 180px"
                  className="full-photo"
                />
              <p>
                Florent Pergjokaj
                <span>Berber</span>
              </p>
            </div>
          </div>
        </section>

        <section className="services" id="services" data-services>
          <div className="section-head">
            <p className="eyebrow" data-reveal>
              Shërbimet
            </p>
            <h2 data-reveal>Arti i prerjes së përsosur.</h2>
            <p className="section-note" data-reveal>
              Çmimet konfirmohen kur rezervon. Pyet Florentin në WhatsApp për menunë aktuale.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" data-service key={service.name}>
                <ServiceMedia service={service} />
                <div className="service-body">
                  <p className="service-index">0{index + 1}</p>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <p className="price">{service.price ?? "Çmimi sipas kërkesës"}</p>
                  <WhatsAppLink className="text-link">Rezervo në WhatsApp</WhatsAppLink>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="craft" id="craft" data-craft>
          <div className="craft-intro">
            <div className="craft-copy">
              <p className="eyebrow">Mjeshtria</p>
              <h2>
                Prerje moderne,
                <span>stil i personalizuar.</span>
              </h2>
            </div>
            <div className="craft-side">
              <p>
                Nga fade klasike te stilet më moderne, çdo prerje realizohet me precizion
                dhe përkushtim.
              </p>
              <div className="craft-arrows">
                <button type="button" onClick={() => scrollCraft(-1)} aria-label="Prerjet e mëparshme">
                  ‹
                </button>
                <button type="button" onClick={() => scrollCraft(1)} aria-label="Prerjet e radhës">
                  ›
                </button>
              </div>
            </div>
          </div>
          <div
            className="craft-row"
            ref={craftRowRef}
            onScroll={(event) => {
              const row = event.currentTarget;
              const max = row.scrollWidth - row.clientWidth;
              const page = max <= 0 ? 0 : Math.round((row.scrollLeft / max) * (craftPages - 1));
              setCraftDot(page);
            }}
          >
            {craftCards.map(({ group, item }) => (
              <figure
                className="craft-tile"
                key={`${group}-${"kind" in item ? item.src : item.src}`}
                role="button"
                tabIndex={0}
                onClick={() => openViewer(item.src)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openViewer(item.src);
                  }
                }}
              >
                {"kind" in item ? (
                  <video
                    muted
                    loop
                    playsInline
                    autoPlay
                    poster={item.poster}
                    aria-label={item.alt}
                  >
                    <source src={item.src} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 900px) 46vw, 18vw"
                    loading="eager"
                  />
                )}
                <figcaption>{group}</figcaption>
              </figure>
            ))}
          </div>
          <div className="craft-dots" aria-hidden="true">
            {Array.from({ length: craftPages }, (_, index) => (
              <i key={index} className={index === craftDot ? "is-active" : undefined} />
            ))}
          </div>
        </section>

        <section className="lookbook" id="gallery">
          <div className="lookbook-copy">
            <p className="eyebrow">Galeria</p>
            <h2>
              Çdo prerje ka
              <span>historinë e vet.</span>
            </h2>
            <p>
              Një përzgjedhje e punës sonë, ku mund të shihni detajet dhe stilin që na
              dallon. Çdo grup është i një personi.
            </p>
            <p className="lookbook-person">{activeGroup.label}</p>
          </div>
          <div
            className={`look-collage look-collage-${activeGroup.items.length}`}
            onPointerDown={(event) => {
              galleryTouch.current = { x: event.clientX, y: event.clientY };
            }}
            onPointerUp={(event) => {
              const start = galleryTouch.current;
              galleryTouch.current = null;
              if (!start) return;
              const dx = event.clientX - start.x;
              const dy = event.clientY - start.y;
              if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy)) return;
              stepGallery(dx < 0 ? 1 : -1);
            }}
          >
            {activeGroup.items.map((entry) => {
              const item = entry.item;
              return (
                <figure
                  className="look-tile"
                  key={`${entry.person}-${"kind" in item ? item.src : item.src}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => openViewer(item.src)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openViewer(item.src);
                    }
                  }}
                >
                  {"kind" in item ? (
                    <video muted loop playsInline autoPlay poster={item.poster} aria-label={item.alt}>
                      <source src={item.src} type="video/mp4" />
                    </video>
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      sizes="(max-width: 900px) 100vw, 42vw"
                      loading="eager"
                    />
                  )}
                </figure>
              );
            })}
            <button className="look-next" type="button" onClick={() => stepGallery(1)} aria-label="Personi tjetër">
              ›
            </button>
          </div>
        </section>

        <section className="experience" id="experience">
          <div className="experience-copy">
            <p className="eyebrow" data-reveal>
              Përvoja
            </p>
            <h2 data-reveal>Jo vetëm një prerje. Përvoja Flori.</h2>
            <p data-reveal>
              Ambienti është pjesë e terminit: një karrige e errët, mure betoni dhe një dritë
              gjashtëkëndore në tavan. Fotografitë janë nga studioja.
            </p>
          </div>
          <div className="experience-stage">
            <div className="experience-main" data-clip>
              <Image
                src="/media/photo-04.webp"
                alt="Pamje bardh e zi e karriges bosh të berberit dhe ambientit të studios"
                fill
                sizes="(max-width: 900px) 100vw, 62vw"
                className="cover"
                data-parallax="8"
              />
            </div>
            <div className="experience-side" data-clip>
              <Image
                src="/media/photo-12.webp"
                alt="Portret i Florent Pergjokaj në studio"
                width={1400}
                height={1050}
                sizes="(max-width: 900px) 70vw, 28vw"
                className="full-photo"
              />
            </div>
            <div className="experience-inset" data-clip>
              <Image
                src="/media/photo-14.webp"
                alt="Florent Pergjokaj duke punuar me një klient"
                width={1600}
                height={1600}
                sizes="(max-width: 900px) 56vw, 22vw"
                className="full-photo"
              />
            </div>
          </div>
        </section>

        <section className="booking" id="book">
          <div className="booking-media" aria-hidden="true">
            <Image
              src="/media/photo-04.webp"
              alt=""
              fill
              sizes="100vw"
              className="cover"
            />
          </div>
          <div className="booking-copy" data-reveal>
            <p className="eyebrow">Terminet</p>
            <h2>Stili yt. Termini yt.</h2>
            <p>
              Gati për prerjen e radhës? Na shkruaj dhe rezervo terminin me Florentin.
              WhatsApp hap një mesazh. Termini nuk konfirmohet automatikisht.
            </p>
            <WhatsAppLink className="btn btn-gold" magnetic>
              Rezervo në WhatsApp
            </WhatsAppLink>
          </div>
        </section>

        <section className="visit" id="visit">
          <div className="visit-copy">
            <p className="eyebrow">Vendndodhja</p>
            <h2>Barber Shop Flori</h2>
            <a
              className="text-link"
              href="https://www.google.com/maps/search/?api=1&query=Barber+Shop+Flori"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hape në Google Maps
            </a>
          </div>
          <div className="visit-map">
            <iframe
              title="Harta e Barber Shop Flori"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2935.9935947663907!2d20.570667590050967!3d42.619091844371106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13530f00069c4bad%3A0xd7e91c3de0892475!2sBarber%20Shop%20Flori!5e0!3m2!1sen!2s!4v1797249744829!5m2!1sen!2s"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <Image
            className="footer-logo"
            src="/media/logo-clear.webp"
            alt="Barbershop Flori"
            width={132}
            height={190}
          />
          <p>Barber Shop Flori</p>
          <p>Florent Pergjokaj</p>
        </div>
        <div>
          <WhatsAppLink className="text-link">WhatsApp {WHATSAPP_DISPLAY}</WhatsAppLink>
          <a
            className="text-link footer-social"
            href="https://www.instagram.com/barbershop.flori/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>
        <div className="footer-end">
          <p>© 2026 Barber Shop Flori</p>
          <button className="back-top" type="button" onClick={scrollTop}>
            <ArrowUp size={16} />
            Kthehu lart
          </button>
        </div>
      </footer>

      <WhatsAppLink className="float-wa" magnetic>
        <MessageCircle size={18} />
        <span>Rezervo</span>
      </WhatsAppLink>

      {viewerIndex !== null ? (
        <div className="photo-viewer" role="dialog" aria-modal="true" aria-label="Foto e plotë">
          <button className="viewer-close" type="button" onClick={closeViewer} aria-label="Mbyll foton">
            ×
          </button>
          <button className="viewer-prev" type="button" onClick={() => stepViewer(-1)} aria-label="Fotoja e mëparshme">
            ‹
          </button>
          <div
            className="viewer-stage"
            onPointerDown={(event) => {
              if (event.pointerType === "touch" && viewerPinch.current) return;
              viewerDrag.current = {
                x: event.clientX,
                y: event.clientY,
                panX: viewerPan.x,
                panY: viewerPan.y,
              };
            }}
            onPointerMove={(event) => {
              const drag = viewerDrag.current;
              if (!drag || viewerZoom === 1) return;
              setViewerPan({
                x: drag.panX + event.clientX - drag.x,
                y: drag.panY + event.clientY - drag.y,
              });
            }}
            onPointerUp={() => {
              viewerDrag.current = null;
            }}
            onDoubleClick={() => {
              setViewerZoom((current) => (current > 1 ? 1 : 2));
              setViewerPan({ x: 0, y: 0 });
            }}
            onTouchStart={(event) => {
              if (event.touches.length !== 2) return;
              const dx = event.touches[0].clientX - event.touches[1].clientX;
              const dy = event.touches[0].clientY - event.touches[1].clientY;
              viewerPinch.current = { distance: Math.hypot(dx, dy), zoom: viewerZoom };
            }}
            onTouchMove={(event) => {
              const pinch = viewerPinch.current;
              if (!pinch || event.touches.length !== 2) return;
              const dx = event.touches[0].clientX - event.touches[1].clientX;
              const dy = event.touches[0].clientY - event.touches[1].clientY;
              const next = Math.min(3, Math.max(1, pinch.zoom * (Math.hypot(dx, dy) / pinch.distance)));
              setViewerZoom(Number(next.toFixed(2)));
              if (next === 1) setViewerPan({ x: 0, y: 0 });
            }}
            onTouchEnd={() => {
              viewerPinch.current = null;
            }}
          >
            {"kind" in viewerItems[viewerIndex] ? (
              <video
                key={viewerItems[viewerIndex].src}
                className="viewer-media"
                muted
                loop
                playsInline
                autoPlay
                controls
                poster={viewerItems[viewerIndex].poster}
                style={{ transform: `translate(${viewerPan.x}px, ${viewerPan.y}px) scale(${viewerZoom})` }}
              >
                <source src={viewerItems[viewerIndex].src} type="video/mp4" />
              </video>
            ) : (
              // Full photo, including the parts the gallery cards crop.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="viewer-media"
                src={viewerItems[viewerIndex].src}
                alt={viewerItems[viewerIndex].alt}
                style={{ transform: `translate(${viewerPan.x}px, ${viewerPan.y}px) scale(${viewerZoom})` }}
              />
            )}
          </div>
          <button className="viewer-next" type="button" onClick={() => stepViewer(1)} aria-label="Fotoja e radhës">
            ›
          </button>
          <div className="viewer-zoom">
            <button type="button" onClick={() => changeZoom(-1)} aria-label="Zvogëlo">
              −
            </button>
            <button type="button" onClick={() => changeZoom(1)} aria-label="Zmadho">
              +
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ServiceMedia({
  service,
}: {
  service: (typeof services)[number];
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const media = mediaRef.current;
    if (!video || !media || !("video" in service) || !service.video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const play = () => {
      video.play().catch(() => undefined);
    };
    const stop = () => {
      video.pause();
    };

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) play();
            else stop();
          });
        },
        { threshold: 0.55 },
      );
      observer.observe(media);
      return () => observer.disconnect();
    }

    media.addEventListener("mouseenter", play);
    media.addEventListener("mouseleave", stop);
    return () => {
      media.removeEventListener("mouseenter", play);
      media.removeEventListener("mouseleave", stop);
    };
  }, [service]);

  const video = "video" in service ? service.video : undefined;
  const poster = "poster" in service ? service.poster : undefined;
  return (
    <div className="service-media" ref={mediaRef}>
      <Image
        src={service.image}
        alt={service.alt}
        width={service.width}
        height={service.height}
        sizes="(max-width: 800px) 100vw, 50vw"
        className="service-photo"
      />
      {video ? (
        <video
          ref={videoRef}
          className="service-video"
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          aria-hidden="true"
        >
          <source src={video} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
