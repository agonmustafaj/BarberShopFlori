export const services = [
  {
    name: "Prerje Signature",
    description:
      "Një prerje e saktë, e formuar sipas tipareve, flokëve dhe stilit tënd.",
    image: "/media/photo-07.webp",
    alt: "Prerje e përfunduar me fade të lartë në Barber Shop Flori",
    price: null as string | null,
  },
  {
    name: "Prerje dhe mjekër",
    description:
      "Prerja dhe mjekra trajtohen së bashku, që e gjithë pamja të qëndrojë e balancuar.",
    image: "/media/photo-02.webp",
    alt: "Prerje e përfunduar me teksturë kaçurrela në Barber Shop Flori",
    price: null as string | null,
  },
  {
    name: "Formësim i mjekrës",
    description:
      "Formësim i kujdesshëm i mjekrës, me vëmendje te linja, dendësia dhe fytyra.",
    image: "/media/photo-14.webp",
    alt: "Florent Pergjokaj duke prerë flokët në Barber Shop Flori",
    price: null as string | null,
  },
  {
    name: "Përvojë e plotë kujdesi",
    description:
      "Një termin më i gjatë, i përqendruar te prerja, përfundimi dhe detajet.",
    image: "/media/photo-04.webp",
    alt: "Karrigia bosh e berberit në ambientin e Barber Shop Flori",
    price: null as string | null,
  },
] as const;

export const craftFrames = [
  {
    src: "/media/photo-03.webp",
    alt: "Florent Pergjokaj duke prerë flokët e një klienti",
    caption: "Në karrige",
  },
  {
    src: "/media/photo-02.webp",
    alt: "Prerje e përfunduar me teksturë kaçurrela",
    caption: "Teksturë",
  },
  {
    src: "/media/photo-05.webp",
    alt: "Prerje mullet me pamje të lagur, e përfunduar",
    caption: "Përfundim",
  },
  {
    src: "/media/photo-06.webp",
    alt: "Prerje e shkurtër, e përfunduar",
    caption: "Prerje e shkurtër",
  },
  {
    src: "/media/photo-07.webp",
    alt: "Prerje me fade të lartë, e përfunduar",
    caption: "Fade",
  },
  {
    src: "/media/photo-08.webp",
    alt: "Prerje me fade dhe teksturë, e përfunduar",
    caption: "Detaj",
  },
  {
    src: "/media/photo-09.webp",
    alt: "Rezultat i përfunduar i prerjes",
    caption: "Linjë",
  },
  {
    src: "/media/photo-10.webp",
    alt: "Rezultat i përfunduar i prerjes, pamje nga afër",
    caption: "Formë",
  },
  {
    src: "/media/photo-13-crop.webp",
    alt: "Rezultat i përfunduar i prerjes, i prerë te flokët",
    caption: "Rezultat",
    objectPosition: "left center",
  },
  {
    src: "/media/photo-14.webp",
    alt: "Florent Pergjokaj në punë",
    caption: "Mjeshtri",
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
