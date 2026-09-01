"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "tl" | "pam";

export const LANGUAGES: { code: Lang; label: string; full: string }[] = [
  { code: "en", label: "EN", full: "English" },
  { code: "tl", label: "TL", full: "Tagalog" },
  { code: "pam", label: "PAM", full: "Kapampangan" },
];

interface Item {
  title: string;
  desc: string;
}

interface Dish {
  name: string;
  desc: string;
  tag: string;
}

export interface Dictionary {
  nav: { home: string; menu: string; about: string; contact: string; cta: string };
  brand: { name: string; subtitle: string };
  hero: {
    eyebrow: string;
    title: string;
    quote: string;
    body: string;
    ctaMenu: string;
    ctaWhatsapp: string;
  };
  trust: { items: Item[] };
  services: { eyebrow: string; title: string; subtitle: string; items: Item[] };
  dishes: { eyebrow: string; title: string; subtitle: string; items: Dish[]; note: string };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    valuesTitle: string;
    values: Item[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    emailLabel: string;
    messengerLabel: string;
    whatsappLabel: string;
    areaLabel: string;
    area: string;
    tipsTitle: string;
    tips: string[];
  };
  cta: { title: string; subtitle: string; button: string };
  footer: { tagline: string; rights: string };
  cart: {
    title: string;
    empty: string;
    orderButton: string;
    clearButton: string;
    messageGreeting: string;
    messageClosing: string;
  };
}

const en: Dictionary = {
  nav: { home: "Home", menu: "Menu", about: "About", contact: "Contact", cta: "Message Us" },
  brand: { name: "Good Old Days", subtitle: "by Jason's Kitchen" },
  hero: {
    eyebrow: "Pampanga-Based Catering",
    title: "Filipino comfort food, served the generous way",
    quote: "Because we believe in serving generously",
    body: "From family reunions to corporate lunches, Good Old Days by Jason's Kitchen brings home-style Kapampangan and Filipino dishes to your table - full trays, full plates, full hearts.",
    ctaMenu: "See Our Dishes",
    ctaWhatsapp: "Chat on WhatsApp",
  },
  trust: {
    items: [
      { title: "Generous Servings", desc: "Full plates and full trays, every order." },
      { title: "Home-Style Recipes", desc: "Kapampangan and Filipino classics, cooked the traditional way." },
      { title: "Any Occasion", desc: "From office lunches to family celebrations." },
      { title: "Easy Booking", desc: "Message us on WhatsApp or Messenger to get a quote." },
    ],
  },
  services: {
    eyebrow: "What We Offer",
    title: "Catering for every occasion",
    subtitle: "Tell us the headcount and the occasion - we'll take care of the rest.",
    items: [
      { title: "Food Trays", desc: "Family-size trays of your favorite dishes, ready to serve." },
      { title: "Catering Services", desc: "Full-service catering with setup, buffet lines, and serving staff." },
      { title: "Bento Meals & Packed Meals", desc: "Individually packed meals for meetings, seminars, or giveaways." },
      { title: "Corporate Lunch", desc: "Reliable, on-time meals for the office." },
      { title: "Party & Event Catering", desc: "Birthdays, reunions, and celebrations, big or small." },
      { title: "Family Gatherings & Celebrations", desc: "Home-style comfort food for the people who matter most." },
      { title: "Meetings, Seminars & Training Events", desc: "Coffee-break snacks to full-course meals." },
      { title: "Customized Food Orders", desc: "Have something specific in mind? We'll work it out with you." },
    ],
  },
  dishes: {
    eyebrow: "Crowd Favorites",
    title: "A taste of the good old days",
    subtitle: "A few of the dishes our guests keep coming back for.",
    items: [
      { name: "Sipo Egg", desc: "Shrimp, ham, and quail eggs stir-fried with fresh vegetables.", tag: "Seafood & Egg" },
      { name: "Golden Shanghai Rolls", desc: "Crispy lumpia shanghai, fried golden and served hot.", tag: "Appetizer" },
      { name: "Beef Lengua", desc: "Tender ox tongue simmered in a rich, savory sauce.", tag: "Beef" },
      { name: "Signature Fried Chicken", desc: "Crispy-skinned fried chicken with a squeeze of calamansi.", tag: "Chicken" },
      { name: "Baked Bangus with Salted Egg", desc: "Milkfish baked and topped with salted egg and vegetables.", tag: "Seafood" },
      { name: "Good Old Days' Pancit", desc: "Our go-to pancit recipe, loaded with shrimp and fresh veggies.", tag: "Noodles" },
    ],
    note: "This is only a sample of our menu - message us for the full list and pricing per tray.",
  },
  about: {
    eyebrow: "Our Story",
    title: "About Good Old Days by Jason's Kitchen",
    paragraphs: [
      "Good Old Days by Jason's Kitchen started with a simple idea: food should be shared generously, the way it always has been in Kapampangan homes.",
      "We cook the dishes we grew up with - the ones that show up at reunions, fiestas, and Sunday lunches - and bring them to your event, your office, or your family table.",
      "Whether it's a tray of pancit for a small gathering or full catering for a hundred guests, we cook every order like it's for our own family.",
    ],
    valuesTitle: "What we stand for",
    values: [
      { title: "Generosity", desc: "Full servings, no shortcuts." },
      { title: "Tradition", desc: "Recipes rooted in Kapampangan and Filipino home cooking." },
      { title: "Warmth", desc: "Food made to be shared with the people you love." },
    ],
  },
  contact: {
    eyebrow: "Get in Touch",
    title: "Let's plan your next event",
    subtitle: "Reach out for a quote - we're happy to help you plan the menu.",
    phoneLabel: "Call or Text",
    emailLabel: "Email",
    messengerLabel: "Messenger",
    whatsappLabel: "WhatsApp",
    areaLabel: "Serving",
    area: "Pampanga and nearby areas",
    tipsTitle: "When you message us, please include:",
    tips: [
      "Date and time of your event",
      "Number of guests",
      "Preferred dishes or occasion",
      "Delivery or pickup location",
    ],
  },
  cta: {
    title: "Planning an event?",
    subtitle: "Let's talk about your menu - big or small, we'd love to cook for you.",
    button: "Message Us on WhatsApp",
  },
  footer: {
    tagline: "Because we believe in serving generously.",
    rights: "All rights reserved.",
  },
  cart: {
    title: "Your Order",
    empty: "Your order is empty. Tap + on any dish to add it.",
    orderButton: "Order via WhatsApp",
    clearButton: "Clear",
    messageGreeting: "Hi Good Old Days! I'd like to order:",
    messageClosing: "Please send me pricing and availability. Thank you!",
  },
};

const tl: Dictionary = {
  nav: { home: "Home", menu: "Menu", about: "Tungkol sa Amin", contact: "Makipag-ugnayan", cta: "Mag-mensahe" },
  brand: { name: "Good Old Days", subtitle: "by Jason's Kitchen" },
  hero: {
    eyebrow: "Catering mula Pampanga",
    title: "Lutong-bahay na Filipino, sagana sa serving",
    quote: "Because we believe in serving generously",
    body: "Mula sa reunions hanggang sa corporate lunch, dinadala ng Good Old Days by Jason's Kitchen ang tunay na lasa ng Kapampangan at Filipino na pagkain sa inyong mesa - puno ang trays, puno ang plato, puno ang puso.",
    ctaMenu: "Tingnan ang Menu",
    ctaWhatsapp: "Mag-chat sa WhatsApp",
  },
  trust: {
    items: [
      { title: "Sagana ang Serving", desc: "Puno ang plato at trays sa bawat order." },
      { title: "Lutong-Bahay", desc: "Kapampangan at Filipino classics, niluto sa tradisyunal na paraan." },
      { title: "Kahit Anong Okasyon", desc: "Mula sa office lunch hanggang family celebration." },
      { title: "Madaling Mag-book", desc: "Mag-message lang sa WhatsApp o Messenger para sa quote." },
    ],
  },
  services: {
    eyebrow: "Mga Serbisyo",
    title: "Catering para sa bawat okasyon",
    subtitle: "Sabihin lang ang bilang ng bisita at okasyon - kami na ang bahala.",
    items: [
      { title: "Food Trays", desc: "Family-size na trays ng paborito ninyong ulam, handa nang ihain." },
      { title: "Catering Services", desc: "Full-service catering na may setup, buffet line, at serving staff." },
      { title: "Bento Meals & Packed Meals", desc: "Individually packed na meals para sa meeting, seminar, o giveaway." },
      { title: "Corporate Lunch", desc: "Maaasahan at on-time na pagkain para sa opisina." },
      { title: "Party & Event Catering", desc: "Kaarawan, reunion, at celebration, malaki man o maliit." },
      { title: "Family Gatherings & Celebrations", desc: "Lutong-bahay na comfort food para sa mahal ninyo sa buhay." },
      { title: "Meetings, Seminars & Training Events", desc: "Mula coffee-break snacks hanggang full-course meal." },
      { title: "Customized Food Orders", desc: "May specific na hiling? Kausapin lang kami." },
    ],
  },
  dishes: {
    eyebrow: "Paboritong Ulam",
    title: "Lasa ng magagandang panahon",
    subtitle: "Ilan sa mga ulam na paulit-ulit hinahanap ng aming mga customer.",
    items: [
      { name: "Sipo Egg", desc: "Hipon, ham, at itlog ng pugo na ginisa kasama ang sariwang gulay.", tag: "Seafood at Itlog" },
      { name: "Golden Shanghai Rolls", desc: "Crispy na lumpia shanghai, pinirito hanggang golden.", tag: "Pampagana" },
      { name: "Beef Lengua", desc: "Malambot na dila ng baka, niluto sa masarap na sarsa.", tag: "Baka" },
      { name: "Signature Fried Chicken", desc: "Malutong na fried chicken na may pandagdag-lasang calamansi.", tag: "Manok" },
      { name: "Baked Bangus with Salted Egg", desc: "Inihaw na bangus na tinopping ng salted egg at gulay.", tag: "Seafood" },
      { name: "Pancit ng Good Old Days", desc: "Ang paborito naming pancit recipe, puno ng hipon at sariwang gulay.", tag: "Pansit" },
    ],
    note: "Sample lamang ito ng aming menu - mag-message para sa buong listahan at presyo per tray.",
  },
  about: {
    eyebrow: "Ang Aming Kwento",
    title: "Tungkol sa Good Old Days by Jason's Kitchen",
    paragraphs: [
      "Nagsimula ang Good Old Days by Jason's Kitchen sa simpleng paniniwala: dapat saganang ibahagi ang pagkain, tulad ng nakasanayan sa tahanang Kapampangan.",
      "Niluluto namin ang mga ulam na kinalakihan namin - yung lumalabas sa reunion, fiesta, at Linggong tanghalian - at dinadala ito sa inyong event, opisina, o mesa ng pamilya.",
      "Isang tray man ng pancit para sa maliit na gathering o full catering para sa isandaang bisita, niluluto namin ang bawat order na parang para sa sarili naming pamilya.",
    ],
    valuesTitle: "Ang aming pinaninindigan",
    values: [
      { title: "Kagandahang-Loob", desc: "Puno ang serving, walang shortcut." },
      { title: "Tradisyon", desc: "Recipes na nakaugat sa lutong-bahay na Kapampangan at Filipino." },
      { title: "Init ng Damdamin", desc: "Pagkaing gawa para ibahagi sa mga mahal mo sa buhay." },
    ],
  },
  contact: {
    eyebrow: "Makipag-ugnayan",
    title: "Balak natin ang susunod ninyong event",
    subtitle: "Mag-message para sa quote - masaya kaming tumulong sa pagplano ng menu.",
    phoneLabel: "Tumawag o Mag-text",
    emailLabel: "Email",
    messengerLabel: "Messenger",
    whatsappLabel: "WhatsApp",
    areaLabel: "Sakop",
    area: "Pampanga at karatig na lugar",
    tipsTitle: "Kapag nag-message kayo, isama sana ang:",
    tips: [
      "Petsa at oras ng event",
      "Bilang ng bisita",
      "Gustong ulam o okasyon",
      "Lugar ng delivery o pickup",
    ],
  },
  cta: {
    title: "May balak na event?",
    subtitle: "Usapan natin ang menu ninyo - malaki man o maliit, gusto namin kayong lutuan.",
    button: "Mag-mensahe sa WhatsApp",
  },
  footer: {
    tagline: "Because we believe in serving generously.",
    rights: "Nakalaan ang lahat ng karapatan.",
  },
  cart: {
    title: "Iyong Order",
    empty: "Wala pang laman ang order mo. Pindutin ang + sa gustong ulam.",
    orderButton: "I-order sa WhatsApp",
    clearButton: "I-clear",
    messageGreeting: "Hi Good Old Days! Gusto ko pong mag-order ng:",
    messageClosing: "Paki-send po ng presyo at availability. Salamat!",
  },
};

const pam: Dictionary = {
  nav: { home: "Bale", menu: "Menu", about: "Tungkul Kekami", contact: "Sulat Kekami", cta: "Sulat Kekami" },
  brand: { name: "Good Old Days", subtitle: "by Jason's Kitchen" },
  hero: {
    eyebrow: "Catering a Manibat Pampanga",
    title: "Kapampangan a pamangan, mayumu at masagana",
    quote: "Because we believe in serving generously",
    body: "Manibat king reunion anggang king corporate lunch, ing Good Old Days by Jason's Kitchen mangdara king tune a lasa ning Kapampangan at Filipino a pamangan king kekayung lamesa - pepnu deng trays, pepnu deng pinggan, pepnu ing kekang pusu.",
    ctaMenu: "Lawan Deng Ulam",
    ctaWhatsapp: "Sulat Kekami king WhatsApp",
  },
  trust: {
    items: [
      { title: "Masagana a Serving", desc: "Pepnu deng pinggan at trays king balang order." },
      { title: "Lutu-Bale", desc: "Kapampangan at Filipino classics, lutu king tradisyunal a paralan." },
      { title: "Ninumang Okasyon", desc: "Manibat king office lunch anggang family celebration." },
      { title: "Mayabe a Pamibook", desc: "Sulat kekami king WhatsApp o Messenger para king quote." },
    ],
  },
  services: {
    eyebrow: "Deng Sinupan Mi",
    title: "Catering para king balang okasyon",
    subtitle: "Sabian mu la ing bilang da reng makibung at ing okasyon - kami ne ing bahala.",
    items: [
      { title: "Food Trays", desc: "Family-size a trays da reng paborito yung ulam, akakas ne ing pamialan." },
      { title: "Catering Services", desc: "Full-service catering a atin setup, buffet line, at serving staff." },
      { title: "Bento Meals & Packed Meals", desc: "Individually packed a meals para king meeting, seminar, o giveaway." },
      { title: "Corporate Lunch", desc: "Mayabe at on-time a pamangan para king opisina." },
      { title: "Party & Event Catering", desc: "Kebaitan, reunion, at celebration, dakal man o mababa." },
      { title: "Family Gatherings & Celebrations", desc: "Lutu-bale a comfort food para karing kekang kaluguran." },
      { title: "Meetings, Seminars & Training Events", desc: "Manibat king coffee-break snacks anggang full-course meal." },
      { title: "Customized Food Orders", desc: "Atin ka bang specific a buri? Pakisabi mu kekami." },
    ],
  },
  dishes: {
    eyebrow: "Paborito Dareng Sasali",
    title: "Lasa na ning matuang panaun",
    subtitle: "Aliwa karing ulam a lagyu-lagyu la reng sasali mikapaintuk.",
    items: [
      { name: "Sipo Egg", desc: "Hipon, ham, at ebun ning pugu a ginisa kayabe deng bayung gulayan.", tag: "Seafood at Ebun" },
      { name: "Golden Shanghai Rolls", desc: "Crispy a lumpia shanghai, pirito anggang malutu.", tag: "Pampagana" },
      { name: "Beef Lengua", desc: "Malambut a dila ning baka, lutu king masustansya a sarsa.", tag: "Baka" },
      { name: "Signature Fried Chicken", desc: "Malutu a fried chicken a atin calamansi.", tag: "Manuk" },
      { name: "Baked Bangus with Salted Egg", desc: "Bangus a inaba at atlungan salted egg at gulayan.", tag: "Seafood" },
      { name: "Pancit ning Good Old Days", desc: "Ing paborito ming recipe ning pancit, pepnu hipon at bayung gulayan.", tag: "Pansit" },
    ],
    note: "Sample yamu iti ning kekaming menu - sulat kekami para king mikakumpletung listahan at pisu king balang tray.",
  },
  about: {
    eyebrow: "Ing Kekaming Kasalesayan",
    title: "Tungkul king Good Old Days by Jason's Kitchen",
    paragraphs: [
      "Ing Good Old Days by Jason's Kitchen migumpisa king metung a simpling paniwala: dapat masaganang mibiye ing pamangan, anti karing bale Kapampangan.",
      "Lutu mi deng ulam a kayanakan mi - deng milalako king reunion, fiesta, at Lingu a tangdi - at dara mi ini king kekayung event, opisina, o lamesa da reng pamilya.",
      "Metung man a tray ning pancit para king mababa a pamibung o full catering para king dinalan a makibung, lutu mi ing balang order a antimo para king sarili ming pamilya.",
    ],
    valuesTitle: "Ing kekaming panindigan",
    values: [
      { title: "Kagalangan", desc: "Pepnu ing serving, alang shortcut." },
      { title: "Tradisyun", desc: "Recipes a mibabatbat king lutu-bale Kapampangan at Filipino." },
      { title: "Pekamalagu a Damdam", desc: "Pamangan a gewa bang mibiye karing kekang kaluguran." },
    ],
  },
  contact: {
    eyebrow: "Sulat Kekami",
    title: "Planuan tamu ing anak yung event",
    subtitle: "Sulat kekami para king quote - masaya kami tumulung king pamialan ning menu.",
    phoneLabel: "Tawagan o i-text",
    emailLabel: "Email",
    messengerLabel: "Messenger",
    whatsappLabel: "WhatsApp",
    areaLabel: "Sasakupan",
    area: "Pampanga at kalapit a lugal",
    tipsTitle: "Nung sulat ke kekami, ipasa mu:",
    tips: [
      "Aldo at oras ning event",
      "Bilang da reng makibung",
      "Buri ing ulam o okasyon",
      "Lugal ning delivery o pickup",
    ],
  },
  cta: {
    title: "Atin kang plano bang event?",
    subtitle: "Pag-usapan ta ing menu mu - dakal man o mababa, buri mi kang lutuan.",
    button: "Sulat Kekami king WhatsApp",
  },
  footer: {
    tagline: "Because we believe in serving generously.",
    rights: "Reserbadu deng lahat a karapatan.",
  },
  cart: {
    title: "Ing Kekang Order",
    empty: "Alang laman ing order mu. I-pindut ing + king buri mung ulam.",
    orderButton: "I-order king WhatsApp",
    clearButton: "I-clear",
    messageGreeting: "Hi Good Old Days! Buri ke pin mag-order:",
    messageClosing: "Pakisabi po ing presyo at availability. Malaus a salamat!",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { en, tl, pam };

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "gooddays-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "tl" || stored === "pam") {
        setLangState(stored);
      }
    } catch {
      // ignore
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
