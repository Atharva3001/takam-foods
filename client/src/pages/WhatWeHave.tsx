import { Link } from "wouter";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { useRef } from "react";
import { MobileNav } from "@/components/MobileNav";

export type ProductCategory = {
  id: string;
  title: string;
  subtitle: string;
  tone: string;
  products: string[];
};

const PRODUCT_SLUGS: Record<string, string> = {
  "सुरळीवडी": "surali-vadi",
  "करंजी - ओला नारळ": "karanji-ol-naral",
  "करंजी - सुका खोबरा": "karanji-suka-khobara",
  "चकली": "chakli",
  "चिवडा - पातळ पोहे": "poha-chivda",
  "गुलाबजामुन": "gulab-jamun",
  "अनारसे": "anarase",
  "अनारसे पीठ": "anarase-peeth",
  "शंकरपाळे - खारे": "shankarpale-khare",
  "शंकरपाळे - गोड": "shankarpale-god",
  "नाचणी लाडू": "nachni-ladoo",
  "पौष्टिक लाडू": "poshtik-ladoo",
  "डिंक लाडू": "dink-ladoo",
  "ड्रायफ्रूट लाडू": "dryfruit-ladoo",
  "मेथ्या लाडू": "methi-ladoo",
  "मूग लाडू": "moong-ladoo",
  "बेसन लाडू": "besan-ladoo",
  "रवा लाडू": "rava-ladoo",
  "अळीव लाडू": "aaliv-ladoo",
  "चॉकलेट ड्राय फ्रूटलाडू": "chocolate-dryfruit-ladoo",
  "उकडीचे मोदक": "ukadiche-modak",
  "डिंक मोदक": "dink-modak",
  "नाचणी मोदक": "nachni-modak",
  "ड्रायफ्रूट मोदक": "dryfruit-modak",
  "बीट मोदक": "beet-modak",
  "पौष्टिक मोदक": "poshtik-modak",
  "तीळकुंद मोदक": "tilkund-modak",
  "गुलकंद मोदक": "gulkand-modak",
  "खवा मोदक": "khava-modak",
};

export function productSlug(name: string) {
  return PRODUCT_SLUGS[name] ?? name.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const categories: ProductCategory[] = [
  {
    id: "faral",
    title: "फराळ प्रकार",
    subtitle: "Faral",
    tone: "bg-peach",
    products: [
      "सुरळीवडी",
      "करंजी - ओला नारळ",
      "करंजी - सुका खोबरा",
      "चकली",
      "चिवडा - पातळ पोहे",
      "गुलाबजामुन",
      "अनारसे",
      "अनारसे पीठ",
      "शंकरपाळे - खारे",
      "शंकरपाळे - गोड",
    ],
  },
  {
    id: "ladoo",
    title: "लाडू प्रकार",
    subtitle: "Ladoo",
    tone: "bg-mascot",
    products: [
      "नाचणी लाडू",
      "पौष्टिक लाडू",
      "डिंक लाडू",
      "ड्रायफ्रूट लाडू",
      "मेथ्या लाडू",
      "मूग लाडू",
      "बेसन लाडू",
      "रवा लाडू",
      "अळीव लाडू",
      "चॉकलेट ड्राय फ्रूटलाडू",
    ],
  },
  {
    id: "modak",
    title: "मोदक प्रकार",
    subtitle: "Modak",
    tone: "bg-mint",
    products: [
      "उकडीचे मोदक",
      "डिंक मोदक",
      "नाचणी मोदक",
      "ड्रायफ्रूट मोदक",
      "बीट मोदक",
      "पौष्टिक मोदक",
      "तीळकुंद मोदक",
      "गुलकंद मोदक",
      "खवा मोदक",
    ],
  },
];

function CategorySlider({ category, categoryIndex }: { category: ProductCategory; categoryIndex: number }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const accents = ["🥣", "🍯", "🌾", "🥥", "✨", "🍃", "🧡", "🍬"];
  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    sliderRef.current.scrollBy({ left: direction === "right" ? sliderRef.current.clientWidth * 0.78 : -sliderRef.current.clientWidth * 0.78, behavior: "smooth" });
  };

  return (
    <section id={category.id} className="scroll-mt-28">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className={`inline-block sticker ${category.tone} px-3 py-1 font-display font-bold text-xs -rotate-2 mb-3`}>{category.subtitle}</div>
          <h2 className="font-display font-extrabold text-ink leading-none" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>{category.title}</h2>
          <p className="font-semibold text-muted-foreground mt-2">घरच्या चवीचे, प्रेमाने तयार केलेले पदार्थ</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-sm border-2 border-ink bg-white rounded-full px-3 py-1">{category.products.length} पदार्थ</span>
          <button type="button" onClick={() => scroll("left")} aria-label={`${category.title} मागे`} className="h-10 w-10 rounded-full border-[2px] border-ink bg-white shadow-[3px_3px_0_var(--ink)] grid place-items-center hover:-translate-y-0.5 transition-transform"><ArrowLeft className="h-4 w-4" /></button>
          <button type="button" onClick={() => scroll("right")} aria-label={`${category.title} पुढे`} className="h-10 w-10 rounded-full border-[2px] border-ink bg-mascot shadow-[3px_3px_0_var(--ink)] grid place-items-center hover:-translate-y-0.5 transition-transform"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div ref={sliderRef} className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5 px-1 [scrollbar-width:thin]">
        {category.products.map((product, index) => (
          <article key={product} className="snap-start shrink-0 w-[72%] sm:w-[42%] lg:w-[29%] xl:w-[23%]">
            <Link href={`/products/${productSlug(product)}`} className="block h-full hover:no-underline group">
              <div className={`sticker h-full min-h-52 p-5 md:p-6 bg-white flex flex-col justify-between transition-transform duration-200 group-hover:-translate-y-1 ${(index + categoryIndex) % 2 ? "rotate-1" : "-rotate-1"}`}>
                <div className="flex items-start justify-between gap-3">
                  <span className={`h-14 w-14 rounded-2xl border-2 border-ink/10 grid place-items-center text-3xl ${category.tone}`}>{accents[(index + categoryIndex * 2) % accents.length]}</span>
                  <span className="font-display text-xs font-bold text-muted-foreground">0{index + 1}</span>
                </div>
                <div className="pt-7">
                  <h3 className="font-display font-extrabold text-xl md:text-2xl leading-snug text-ink">{product}</h3>
                  <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-ink/15 pt-3">
                    <span className="text-xs font-bold text-muted-foreground">घरगुती • टाकम स्पेशल</span>
                    <span className="text-xs font-extrabold bg-mascot px-2.5 py-1 rounded-full">View details ↗</span>
                  </div>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function WhatWeHave() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-cream">
      <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b-[3px] border-ink">
        <div className="container flex items-center justify-between py-2">
          <Link href="/" className="flex items-center gap-2.5 hover:no-underline">
            <img
              src="/images/takam_logo_C_transparent.webp"
              alt="टाकम badge"
              className="h-14 w-14 md:h-16 md:w-16 -rotate-6 drop-shadow-[3px_3px_0_rgba(30,27,22,0.35)]"
            />
            <span className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-ink">टाकम</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 font-display font-bold">
            <Link href="/" className="hover:underline decoration-[3px] decoration-mint underline-offset-4">Home</Link>
            <Link href="/what-we-have" className="sticker bg-mascot px-4 py-2 -rotate-1 hover:no-underline">What We Have</Link>
          </nav>
          <MobileNav />
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden py-12 md:py-20 bg-peach/35">
          <div className="container relative">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 sticker bg-mint px-4 py-1.5 font-display font-bold text-sm -rotate-2 mb-5">
                <Sparkles className="h-4 w-4" /> घरगुती • चविष्ट • मस्त
              </div>
              <h1 className="font-display font-extrabold text-ink leading-tight" style={{ fontSize: "clamp(2.6rem, 6vw, 4.6rem)" }}>
                What We Have
              </h1>
              <p className="mt-3 text-lg md:text-xl font-semibold text-muted-foreground">
                टाकमच्या घरगुती पदार्थांची एक झलक. तुमचा आवडता प्रकार निवडा!
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {categories.map((category, index) => (
                <a key={category.id} href={`#${category.id}`} className={`sticker ${category.tone} px-4 py-2 font-display font-bold ${index % 2 ? "rotate-2" : "-rotate-2"} hover:no-underline`}>
                  {category.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="container py-12 md:py-16 space-y-14 md:space-y-20">
          {categories.map((category, categoryIndex) => (
            <CategorySlider key={category.id} category={category} categoryIndex={categoryIndex} />
          ))}
        </section>

        <section className="container pb-16 md:pb-20">
          <div className="sticker bg-mascot p-7 md:p-10 text-center max-w-3xl mx-auto rotate-1">
            <h2 className="font-display font-extrabold text-2xl md:text-3xl">आवडलं काही?</h2>
            <p className="font-semibold mt-2">तुमच्या आवडीच्या पदार्थाबद्दल WhatsApp वर विचारा.</p>
            <a
              href="https://wa.me/919371055473?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%95%E0%A4%BE%E0%A4%B0%20%E0%A4%9F%E0%A4%BE%E0%A4%95%E0%A4%AE!%20मला%20products%20बद्दल%20माहिती%20हवी%20आहे."
              target="_blank"
              rel="noopener noreferrer"
              className="sticker-btn bg-white px-6 py-3 inline-flex items-center gap-2 mt-5"
            >
              WhatsApp करा <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t-[3px] border-ink bg-ink text-cream">
        <div className="container py-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-display font-extrabold text-xl">टाकम</p>
          <p className="text-sm font-semibold opacity-80">घरगुती । चविष्ट । मस्त</p>
        </div>
      </footer>
    </div>
  );
}
