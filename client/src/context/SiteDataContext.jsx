import { createContext, useContext, useState } from "react";

const STORAGE_KEY = "gsw-site-data";

const DEFAULT_DATA = {
  hero: {
    badge: "Kakheti · Georgia · Est. 2008",
    title: "Where the Earth",
    titleHighlight: "Remembers",
    subtitle: "GeorgianSun crafts single-estate wines from ancient qvevri — clay vessels buried in the volcanic soils of Kakheti, just as our ancestors did 8,000 years ago.",
    trustBadges: ["8,000 Years of Tradition", "Certified Organic", "42 Awards", "Estate Grown"],
    floatingCards: [
      { title: "Qvevri Aged", sub: "Clay & time" },
      { title: "Saperavi", sub: "Our flagship" },
      { title: "Kakheti", sub: "41°N vineyard" },
    ],
    scrollLabel: "Discover",
  },
  stats: [
    { id: 1, value: 8000, suffix: "", label: "Years of Georgian Wine", labelKa: "წლის ღვინის ტრადიცია" },
    { id: 2, value: 42, suffix: "+", label: "International Awards", labelKa: "საერთაშორისო ჯილდო" },
    { id: 3, value: 6, suffix: "", label: "Grape Varieties", labelKa: "ყურძნის ჯიში" },
    { id: 4, value: 98, suffix: "%", label: "Organic Certified", labelKa: "ბიო სერტიფიცირებული" },
  ],
  wines: [
    {
      slug: "saperavi-reserve",
      badge: "Flagship",
      level: "2021 · Red",
      title: "Saperavi Reserve",
      description: "Our signature red. Deep garnet with notes of black cherry, dark plum, and crushed violet — aged 18 months in ancient qvevri clay.",
      duration: "18 months",
      sessionsPerWeek: "Qvevri aged",
      groupSize: "750 ml",
      features: [
        "Wild dark berry & black cherry",
        "Structured velvet tannins",
        "Volcanic mineral finish",
        "Best at 16–18 °C",
      ],
      price: 45,
    },
    {
      slug: "rkatsiteli-amber",
      badge: "Most Loved",
      level: "2022 · Amber",
      title: "Rkatsiteli Amber",
      description: "Six months of skin contact in qvevri produce a burnished amber wine with apricot, walnut, and dried rose petal. Unique. Unforgettable.",
      duration: "6 months skin",
      sessionsPerWeek: "Amber wine",
      groupSize: "750 ml",
      features: [
        "Apricot, quince & dried rose",
        "Tannins from skin contact",
        "Hazelnut & beeswax finish",
        "Best at 12–14 °C",
      ],
      price: 38,
    },
    {
      slug: "mtsvane-white",
      badge: "New Vintage",
      level: "2023 · White",
      title: "Mtsvane Blanc",
      description: "Crisp and aromatic from high-altitude vines at 700 m. Citrus blossom, green apple, and a long salty finish — the essence of Caucasian summer.",
      duration: "3 months sur lie",
      sessionsPerWeek: "White wine",
      groupSize: "750 ml",
      features: [
        "Citrus blossom & green apple",
        "Chalky mineral backbone",
        "Refreshing acidity",
        "Best at 8–10 °C",
      ],
      price: 32,
    },
    {
      slug: "kisi-natural",
      badge: "Limited",
      level: "2022 · Natural",
      title: "Kisi Natural",
      description: "Zero sulphites, wild-fermented Kisi from century-old vines. Complex, alive, and ever-changing — a wine that breathes with you.",
      duration: "No additions",
      sessionsPerWeek: "Natural wine",
      groupSize: "750 ml",
      features: [
        "Ripe pear & mango",
        "Lively natural effervescence",
        "No added sulphites",
        "Best at 10–12 °C",
      ],
      price: 52,
    },
  ],
  contact: {
    phone: "+995 599 800 800",
    email: "hello@georgiansunwine.ge",
    address: "Telavi District, Kakheti, Georgia",
    hours: "Mon–Sat: 10:00–18:00 (cellar door)",
    social: {
      facebook: "#",
      instagram: "#",
      youtube: "#",
      linkedin: "#",
    },
  },
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    return { ...DEFAULT_DATA, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_DATA;
  }
}

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [siteData, setSiteData] = useState(load);

  const update = (section, value) => {
    setSiteData((prev) => {
      const next = { ...prev, [section]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const reset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSiteData(DEFAULT_DATA);
  };

  return (
    <SiteDataContext.Provider value={{ siteData, update, reset, DEFAULT_DATA }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error("useSiteData must be inside <SiteDataProvider>");
  return ctx;
}
