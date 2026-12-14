export const services = [
  {
    name: "Prerje Signature",
    description:
      "Një prerje e saktë, e formuar sipas tipareve, flokëve dhe stilit tënd.",
    image: "/media/photo-15-haircut.webp",
    alt: "Prerje anësore me fade, e pastër, në Barber Shop Flori",
    width: 900,
    height: 1200,
    video: "/media/haircut-loop.mp4",
    poster: "/media/haircut-poster.jpg",
    price: null as string | null,
  },
  {
    name: "Prerje dhe mjekër",
    description:
      "Prerja dhe mjekra trajtohen së bashku, që e gjithë pamja të qëndrojë e balancuar.",
    image: "/media/photo-02.webp",
    alt: "Prerje e përfunduar me teksturë kaçurrela në Barber Shop Flori",
    width: 1050,
    height: 1400,
    price: null as string | null,
  },
  {
    name: "Formësim i mjekrës",
    description:
      "Formësim i kujdesshëm i mjekrës, me vëmendje te linja, dendësia dhe fytyra.",
    image: "/media/photo-16-beard.webp",
    alt: "Profil me mjekër të plotë dhe fade në Barber Shop Flori",
    width: 900,
    height: 1200,
    price: null as string | null,
  },
  {
    name: "Përvojë e plotë kujdesi",
    description:
      "Një termin më i gjatë, i përqendruar te prerja, përfundimi dhe detajet.",
    image: "/media/photo-11.webp",
    alt: "Portret i Florent Pergjokaj",
    width: 1050,
    height: 1400,
    price: null as string | null,
  },
] as const;

export const craftFrames = [
  {
    src: "/media/photo-05.webp",
    alt: "Prerje mullet me pamje të lagur, fade dhe mjekër",
    caption: "Mullet",
    width: 788,
    height: 1400,
  },
  {
    src: "/media/photo-06.webp",
    alt: "I njëjti klient me mullet, fade dhe mjekër",
    caption: "Mullet",
    width: 788,
    height: 1400,
  },
  {
    src: "/media/photo-02.webp",
    alt: "Prerje e përfunduar me teksturë kaçurrela",
    caption: "Teksturë",
    width: 1050,
    height: 1400,
  },
  {
    src: "/media/photo-07.webp",
    alt: "Prerje me fade të lartë, e përfunduar",
    caption: "Fade",
    width: 788,
    height: 1400,
  },
  {
    src: "/media/photo-08.webp",
    alt: "Prerje me fade dhe teksturë, e përfunduar",
    caption: "Detaj",
    width: 788,
    height: 1400,
  },
  {
    src: "/media/photo-09.webp",
    alt: "Rezultat i përfunduar i prerjes",
    caption: "Linjë",
    width: 786,
    height: 1400,
  },
  {
    src: "/media/photo-10.webp",
    alt: "Rezultat i përfunduar i prerjes, pamje nga afër",
    caption: "Formë",
    width: 788,
    height: 1400,
  },
  {
    src: "/media/photo-13-crop.webp",
    alt: "Rezultat i përfunduar i prerjes",
    caption: "Rezultat",
    width: 900,
    height: 956,
  },
  {
    src: "/media/photo-15-haircut.webp",
    alt: "Prerje anësore me fade",
    caption: "Prerje",
    width: 900,
    height: 1200,
  },
  {
    src: "/media/photo-16-beard.webp",
    alt: "Profil me mjekër të plotë dhe fade",
    caption: "Mjekër",
    width: 900,
    height: 1200,
  },
  {
    src: "/media/photo-03.webp",
    alt: "Florent Pergjokaj duke prerë flokët e një klienti",
    caption: "Florent",
    width: 734,
    height: 1400,
  },
  {
    src: "/media/photo-14.webp",
    alt: "Florent Pergjokaj në punë",
    caption: "Florent",
    width: 1600,
    height: 1600,
  },
  {
    src: "/media/photo-11.webp",
    alt: "Portret i Florent Pergjokaj",
    caption: "Florent",
    width: 1050,
    height: 1400,
  },
  {
    src: "/media/photo-12.webp",
    alt: "Portret i Florent Pergjokaj në studio",
    caption: "Florent",
    width: 1400,
    height: 1050,
  },
] as const;

export const navLinks = [
  { href: "#introduction", label: "Studio" },
  { href: "#services", label: "Shërbimet" },
  { href: "#craft", label: "Mjeshtria" },
  { href: "#experience", label: "Përvoja" },
  { href: "#book", label: "Rezervo" },
  { href: "#visit", label: "Harta" },
] as const;
