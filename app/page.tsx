"use client";

import Link from "next/link";
import {
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import { useState } from "react";

const fabrics = [
  {
    name: "Iconic",
    category: "Explore our Iconic collection",
    images: [
      "/images/iconic/iconic-1.jpeg",
      "/images/iconic/iconic-2.jpeg",
      "/images/iconic/iconic-3.jpeg",
    ],
  },
  {
    name: "Alarọdúdú",
    category: "Explore our Alarọdúdú collection",
    images: [
      "/images/alarodudu/Alarodudu-1.jpeg",
      "/images/alarodudu/Alarodudu-2.jpeg",
      "/images/alarodudu/Alarodudu-3.jpeg",
    ],
  },
  {
    name: "Mix & Match",
    category: "Explore our Mix & Match collection",
    images: [
      "/images/mix-and-match/mix-1.jpeg",
      "/images/mix-and-match/mix-2.jpeg",
      "/images/mix-and-match/mix-3.jpeg",
    ],
  },
  {
    name: "Our Culture",
    category: "Explore our Our Culture collection",
    images: [
      "/images/our-culture/culture-1.jpeg",
      "/images/our-culture/culture-2.jpeg",
      "/images/our-culture/culture-3.jpeg",
    ],
  },
  {
    name: "Vibrant",
    category: "Explore our Vibrant collection",
    images: [
      "/images/vibrant/vibrant-1.jpeg",
      "/images/vibrant/vibrant-2.jpeg",
      "/images/vibrant/vibrant-3.jpeg",
    ],
  },
];

const whatsappNumber = "2348067824529git status";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Aramy Fabrics, I would like to make an enquiry about your fabrics.",
  )}`;

  return (
    <main className="min-h-screen bg-[#faf7f1] text-[#30251f]">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-[#e9dfd2] bg-[#faf7f1]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-2xl font-serif font-bold tracking-widest"
          >
            ARAMY<span className="text-[#9b573e]">.</span>
            <span className="block text-[9px] tracking-[0.5em] font-bold">
              FABRICS
            </span>
          </Link>

          <div className="hidden items-center gap-9 text-sm md:flex">
            <a href="#home">Home</a>
            <a href="#shop">Shop</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 bg-[#783f32] px-5 py-3 text-sm text-white md:flex"
          >
            <MessageCircle size={17} />
            Order on WhatsApp
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-[#e9dfd2] px-6 py-6 md:hidden">
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="#shop" onClick={() => setMenuOpen(false)}>
              Shop
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About Us
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
            <a href={whatsappLink} target="_blank" rel="noreferrer">
              Order on WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[650px] items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(25,15,12,.75),rgba(25,15,12,.25)),url('/images/vibrant/vibrant-1.jpeg')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-24 text-white">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-[#e8b99b]">
            The beauty of African heritage
          </p>

          <h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
            Tradition Woven
            <span className="block italic text-[#e8b99b]">Into Elegance.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-white/80 md:text-base font-semibold">
            Discover our exclusive Iconic, Alarọdúdú, Mix & Match, Our Culture
            and Vibrant collections, carefully selected to celebrate culture,
            beauty and style.
          </p>

          <a
            href="#shop"
            className="mt-10 inline-flex items-center gap-3 bg-[#9b573e] px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-[#7d422e]"
          >
            Explore Collection <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 text-center" id="about">
        <p className="text-xs uppercase tracking-[0.35em] text-[#9b573e]">
          Welcome to Aramy Fabrics
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-3xl leading-relaxed md:text-4xl">
          Celebrating African Heritage Through Beautiful Fabrics
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#76665c]">
          At Aramy Fabrics, we celebrate the beauty, colour and creativity of
          African textiles. Explore our Iconic, Alarọdúdú, Mix & Match, Our
          Culture and Vibrant collections, thoughtfully presented for your
          everyday style and special occasions.
        </p>
      </section>

      {/* COLLECTION */}
      <section id="shop" className="bg-[#f5efe6] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-[#9b573e]">
              The Aramy Collection
            </p>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl">
              Fabrics That Tell A Story
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#76665c]">
              Explore our carefully curated collections, where African heritage
              meets contemporary elegance.
            </p>
          </div>

          <div className="space-y-24">
            {fabrics.map((fabric, collectionIndex) => {
              const message = `Hello Aramy Fabrics, I am interested in your ${fabric.name} collection. Please share more details and pricing.`;

              return (
                <div key={fabric.name}>
                  <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#d9cbbd] pb-6 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-[#9b573e]">
                        Collection 0{collectionIndex + 1}
                      </p>
                      <h3 className="mt-3 font-serif text-3xl md:text-4xl">
                        {fabric.name}
                      </h3>
                      <p className="mt-3 text-sm text-[#76665c]">
                        {fabric.category}
                      </p>
                    </div>

                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-fit items-center gap-2 bg-[#783f32] px-6 py-4 text-xs uppercase tracking-wider text-white transition hover:bg-[#9b573e]"
                    >
                      <MessageCircle size={16} />
                      Enquire Now
                      <ArrowRight size={15} />
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
                    {fabric.images.map((image, index) => (
                      <div key={image} className="group">
                        <div className="relative aspect-[3/4] overflow-hidden bg-[#e9dfd2]">
                          <img
                            src={image}
                            alt={`${fabric.name} fabric design ${index + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-[#9b573e]">
            The Aramy Experience
          </p>

          <h2 className="mt-5 font-serif text-4xl">
            Why Choose Aramy Fabrics?
          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              ["Quality Fabrics", "Beautiful fabrics selected with care."],
              [
                "Cultural Elegance",
                "Celebrating the beauty of African heritage.",
              ],
              [
                "Easy Ordering",
                "Make enquiries and place orders directly through WhatsApp.",
              ],
            ].map(([title, description]) => (
              <div key={title}>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f0e9df] text-[#9b573e]">
                  <ShoppingBag size={23} />
                </div>
                <h3 className="mt-5 font-serif text-xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#76665c]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="bg-[#30251f] px-6 py-20 text-center text-white"
      >
        <p className="text-xs uppercase tracking-[0.35em] text-[#e8b99b]">
          Let's help you find your fabric
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
          Your Perfect Fabric Is Just a Message Away.
        </h2>

        <p className="mt-6 text-sm text-white/70">
          Have questions about our fabrics? Chat with us on WhatsApp.
        </p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="mt-9 inline-flex items-center gap-3 bg-[#9b573e] px-9 py-4 text-sm font-semibold hover:bg-[#b16a4e]"
        >
          <MessageCircle size={19} />
          Chat With Us
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#211915] px-6 py-10 text-center text-white">
        <h3 className="font-serif text-2xl tracking-widest">ARAMY FABRICS</h3>

        <p className="mt-4 text-xs text-white/50">
          Tradition woven into elegance.
        </p>

        <div className="mt-6 flex justify-center">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="text-[#e8b99b] hover:text-white"
          >
            <MessageCircle size={21} />
          </a>
        </div>

        <p className="mt-8 text-xs text-white/40">
          © 2026 Aramy Fabrics. All rights reserved.
        </p>
      </footer>

      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          "Hello Aramy Fabrics, I would like to make an enquiry about your fabrics.",
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Aramy Fabrics on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
      >
        <MessageCircle size={27} />
      </a>
    </main>
  );
}
