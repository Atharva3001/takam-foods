import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowUpRight, ChefHat, MessageCircle, Sparkles } from "lucide-react";
import { MobileNav } from "@/components/MobileNav";
import { categories, productSlug } from "./WhatWeHave";

const PHONE = "9371055473";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:slug");
  const product = categories.flatMap((category) => category.products.map((name) => ({ name, category }))).find((item) => productSlug(item.name) === params?.slug);

  if (!product) {
    return (
      <main className="min-h-screen bg-cream grid place-items-center px-5">
        <div className="sticker bg-white p-8 text-center max-w-md">
          <h1 className="font-display text-3xl font-extrabold">हा पदार्थ सापडला नाही!</h1>
          <p className="mt-2 font-semibold">कृपया आमच्या पदार्थांच्या यादीतून निवडा.</p>
          <Link href="/what-we-have" className="sticker-btn inline-flex bg-mascot px-5 py-2 mt-5">सर्व पदार्थ पाहा</Link>
        </div>
      </main>
    );
  }

  const message = encodeURIComponent(`नमस्कार टाकम! मला ${product.name} बद्दल अधिक माहिती हवी आहे.`);

  return (
    <div className="min-h-screen flex flex-col bg-cream overflow-x-hidden">
      <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b-[3px] border-ink">
        <div className="container flex items-center justify-between py-2">
          <Link href="/" className="flex items-center gap-2.5 hover:no-underline">
            <img src="/images/takam_logo_C_transparent.webp" alt="टाकम" className="h-14 w-14 md:h-16 md:w-16 -rotate-6" />
            <span className="font-display font-extrabold text-3xl md:text-4xl text-ink">टाकम</span>
          </Link>
          <nav className="hidden md:flex items-center gap-5 font-display font-bold">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/what-we-have" className="sticker bg-mascot px-4 py-2 hover:no-underline">What We Have</Link>
          </nav>
          <MobileNav />
        </div>
      </header>

      <main className="flex-1">
        <div className="container py-6">
          <Link href="/what-we-have" className="inline-flex items-center gap-2 font-display font-bold hover:underline"><ArrowLeft className="h-4 w-4" /> सर्व पदार्थांकडे परत</Link>
        </div>
        <section className="container pb-14 md:pb-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div className={`sticker ${product.category.tone} p-5 md:p-8 rotate-1`}>
              <div className="aspect-[4/3] rounded-2xl border-[3px] border-ink/15 bg-cream/75 grid place-items-center overflow-hidden">
                <div className="text-center">
                  <div className="text-7xl md:text-8xl mb-3" aria-hidden="true">{product.category.id === "modak" ? "🥟" : product.category.id === "ladoo" ? "🍡" : "🍘"}</div>
                  <p className="font-display font-bold text-sm text-muted-foreground">TakaM Homemade</p>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4 gap-3">
                <span className="sticker bg-white px-3 py-1 font-display font-bold text-sm">{product.category.subtitle}</span>
                <span className="font-display font-bold text-sm">घरगुती • चविष्ट • मस्त</span>
              </div>
            </div>
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 sticker bg-mascot px-4 py-1.5 font-display font-bold text-sm -rotate-2"><Sparkles className="h-4 w-4" /> टाकमची खासियत</div>
              <h1 className="font-display font-extrabold text-ink leading-tight" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>{product.name}</h1>
              <p className="text-lg md:text-xl font-semibold text-muted-foreground">महाराष्ट्रीयन घरगुती चवीचा एक खास अनुभव.</p>
              <p className="font-semibold leading-relaxed">या पदार्थाची उपलब्धता, किंमत, पॅक साइज आणि ऑर्डरविषयी अधिक माहितीसाठी आम्हाला WhatsApp वर संपर्क करा.</p>
              <div className="flex flex-wrap gap-3">
                <a href={`https://wa.me/91${PHONE}?text=${message}`} target="_blank" rel="noopener noreferrer" className="sticker-btn bg-mascot px-6 py-3 inline-flex items-center gap-2 text-lg"><MessageCircle className="h-5 w-5" /> WhatsApp वर चौकशी करा <ArrowUpRight className="h-4 w-4" /></a>
                <Link href="/what-we-have" className="sticker-btn bg-white px-5 py-3 inline-flex items-center gap-2"><ChefHat className="h-4 w-4" /> आणखी पदार्थ पाहा</Link>
              </div>
              <div className="sticker bg-white p-4 md:p-5">
                <p className="font-display font-extrabold text-lg">ऑर्डर करण्यापूर्वी</p>
                <p className="font-semibold text-sm text-muted-foreground mt-1">किंमत आणि उपलब्धता प्रत्येक बॅचनुसार बदलू शकते. सध्याची माहिती WhatsApp वर निश्चित करा.</p>
              </div>
            </div>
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
