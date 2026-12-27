import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowUpRight, ChefHat, MessageCircle, Sparkles } from "lucide-react";
import { MobileNav } from "@/components/MobileNav";
import { categories, productSlug } from "./WhatWeHave";
import { getProduct } from "@/lib/products";
import ProductPage from "./ProductPage";

const PHONE = "9371055473";
const PRODUCT_IMAGES: Record<string, string> = {
  "surali-vadi": "/images/surali-vadi-1.jpeg",
  "gulab-jamun": "/images/gulab-jamun-3.jpeg",
  "aaliv-ladoo": "/images/aalive-ladu-2.jpeg",
  "ukadiche-modak": "/images/takam_ukadiche_modak_hero_mascot.webp",
  "dink-modak": "/images/takam_modak_dink_v2.webp",
  "nachni-modak": "/images/takam_modak_nachni_v2.webp",
  "dryfruit-modak": "/images/takam_modak_dryfruit_v2.webp",
  "beet-modak": "/images/takam_modak_beet_v2.webp",
  "poshtik-modak": "/images/takam_modak_poshtik_v2.webp",
  "tilkund-modak": "/images/takam_modak_tilkund_v2.webp",
  "gulkand-modak": "/images/takam_modak_gulkand_v2.webp",
};

export default function ProductDetail() {
  const { slug = "" } = useParams<{ slug: string }>();
  if (getProduct(slug)) return <ProductPage />;
  const product = categories.flatMap((category) => category.products.map((name) => ({ name, category }))).find((item) => productSlug(item.name) === slug);
  if (!product) {
    return <main className="min-h-screen bg-cream grid place-items-center px-5"><div className="sticker bg-white p-8 text-center max-w-md"><h1 className="font-display text-3xl font-extrabold">हा पदार्थ सापडला नाही!</h1><p className="mt-2 font-semibold">कृपया आमच्या पदार्थांच्या यादीतून निवडा.</p><Link href="/what-we-have" className="sticker-btn inline-flex bg-mascot px-5 py-2 mt-5">सर्व पदार्थ पाहा</Link></div></main>;
  }
  const image = PRODUCT_IMAGES[slug];
  const emoji = product.category.id === "modak" ? "🥟" : product.category.id === "ladoo" ? "🍡" : "🍘";
  const message = encodeURIComponent(`नमस्कार टाकम! मला ${product.name} बद्दल अधिक माहिती आणि सध्याची किंमत जाणून घ्यायची आहे.`);
  return (
    <div className="min-h-screen flex flex-col bg-cream overflow-x-hidden">
      <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b-[3px] border-ink"><div className="container flex items-center justify-between py-2"><Link href="/" className="flex items-center gap-2.5 hover:no-underline"><img src="/images/takam_logo_C_transparent.webp" alt="टाकम" className="h-14 w-14 md:h-16 md:w-16 -rotate-6" /><span className="font-display font-extrabold text-3xl md:text-4xl text-ink">टाकम</span></Link><nav className="hidden md:flex items-center gap-5 font-display font-bold"><Link href="/" className="hover:underline">Home</Link><Link href="/what-we-have" className="sticker bg-mascot px-4 py-2 hover:no-underline">What We Have</Link></nav><MobileNav /></div></header>
      <main className="flex-1">
        <div className="container pt-6 text-sm font-display font-bold text-muted-foreground"><Link href="/" className="hover:underline">Home</Link> / <Link href="/what-we-have" className="hover:underline">What We Have</Link> / <span className="text-ink">{product.name}</span></div>
        <section className="py-8 md:py-14"><div className="container grid md:grid-cols-2 gap-8 lg:gap-14 items-start">
          <div className={`sticker -rotate-1 ${product.category.tone} p-3 md:p-5`}><div className="aspect-[4/3] w-full flex items-center justify-center overflow-hidden border-2 border-ink/10 bg-white/70">{image ? <img src={image} alt={product.name} className="h-full w-full object-contain" /> : <span className="text-[10rem]" role="img" aria-label={product.name}>{emoji}</span>}</div><p className="mt-3 text-center text-xs font-bold text-muted-foreground">{image ? "📸 TAKAM product photo" : "घरगुती • टाकम स्पेशल"}</p></div>
          <div className="space-y-5"><span className="sticker inline-flex -rotate-2 bg-mascot px-3 py-1 font-display text-sm font-bold"><Sparkles className="h-4 w-4 mr-1" /> {product.category.subtitle}</span><h1 className="font-display font-extrabold text-ink leading-tight" style={{fontSize:"clamp(2.4rem,5vw,3.8rem)"}}>{product.name}</h1><p className="font-display text-xl font-bold text-muted-foreground">घरगुती महाराष्ट्रीयन चव</p><p className="text-lg font-semibold leading-relaxed">प्रेमाने तयार केलेला टाकमचा खास पदार्थ. ताजेपणा, घरची चव आणि प्रत्येक घासात आपलेपणा!</p>
            <div className="sticker bg-white p-5"><h2 className="font-display text-xl font-extrabold">या पदार्थाबद्दल</h2><p className="mt-2 font-semibold leading-relaxed">किंमत, पॅक साइज, ingredients आणि उपलब्धतेची सध्याची माहिती जाणून घेण्यासाठी आम्हाला WhatsApp वर संपर्क करा.</p></div>
            <a href={`https://wa.me/91${PHONE}?text=${message}`} target="_blank" rel="noopener noreferrer" className="sticker-btn inline-flex w-full items-center justify-center gap-2 bg-tomato px-5 py-4 font-display text-lg font-bold text-white"><MessageCircle className="h-5 w-5" /> WhatsApp वर enquiry करा <ArrowUpRight className="h-4 w-4" /></a>
            <Link href="/what-we-have" className="sticker-btn inline-flex items-center justify-center gap-2 bg-mint px-5 py-3 font-display font-bold"><ChefHat className="h-4 w-4" /> आणखी पदार्थ पाहा</Link>
            <p className="text-center text-sm font-bold text-muted-foreground">WhatsApp: {PHONE}</p>
          </div></div></section>
        <section className="bg-peach/30 py-12"><div className="container"><h2 className="font-display text-2xl font-extrabold text-center mb-6">आणखी टाकम favourites 👇</h2><div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{categories.flatMap((category) => category.products.map((name) => ({name,category}))).filter((item) => item.name !== product.name).slice(0,8).map((item) => <Link key={item.name} href={`/product/${productSlug(item.name)}`} className="sticker bg-white p-3 hover:no-underline"><div className={`aspect-video grid place-items-center text-5xl ${item.category.tone}`}>{item.category.id === "modak" ? "🥟" : item.category.id === "ladoo" ? "🍡" : "🍘"}</div><p className="mt-2 font-display font-extrabold leading-tight">{item.name}</p></Link>)}</div></div></section>
      </main>
      <footer className="border-t-[3px] border-ink bg-ink text-cream"><div className="container py-8 flex items-center justify-between"><p className="font-display font-extrabold text-2xl">टाकम</p><p className="text-sm font-semibold opacity-80">घरगुती • चविष्ट • मस्त</p></div></footer>
    </div>
  );
}
