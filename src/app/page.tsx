"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/features/Hero"
import { ProductCard } from "@/components/features/ProductCard"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const featuredProducts = [
  {
    id: "1",
    name: "Dark Sage",
    brand: "The Silent Guardian",
    price: 140,
    salePrice: 57,
    category: "Unisex",
    image: "/images/product-1.png"
  },
  {
    id: "2",
    name: "Noir Woods",
    brand: "The Architect of Strength",
    price: 140,
    salePrice: 57,
    category: "Men",
    image: "/images/product-2.png"
  },
  {
    id: "3",
    name: "Obsidian Amber",
    brand: "Nocturnal Elegance",
    price: 140,
    salePrice: 57,
    category: "Men",
    image: "/images/product-3.png"
  },
  {
    id: "4",
    name: "Steel Vetiver",
    brand: "Metallic Precision",
    price: 140,
    salePrice: 57,
    category: "Men",
    image: "/images/product-4.png"
  },
]

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F9F9F7]">
      <Navbar />
      <Hero />

      {/* Intro Section */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-4">
          <span className="inline-block px-4 py-1 rounded-full border border-gray-200 text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">
            Explore Collection
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1A2E1A] mb-4">
            Crafted for the <br /> Discerning Gentleman
          </h2>
        </div>
      </section>

      {/* Product Carousel / Grid */}
      <section className="pb-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                brand={product.brand}
                price={product.price}
                salePrice={product.salePrice}
                image={product.image}
                category={product.category}
              />
            ))}
          </div>

          {/* Slider Controls (Visual Only) */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <div className="h-1 w-32 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-[#1A2E1A] rounded-full" />
            </div>
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#1A2E1A] hover:text-white transition-colors">
                <ArrowRight size={14} className="rotate-180" />
              </button>
              <button className="w-8 h-8 rounded-full bg-[#1A2E1A] text-white flex items-center justify-center hover:bg-black transition-colors">
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Journal Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-[#F4F4F4] text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">
              HN Perfumes Journal
            </span>
            <h2 className="font-serif text-4xl font-bold text-[#1A2E1A] mb-4">
              Insights on Fragrance, <br /> Style, and Presence.
            </h2>
            <div className="flex justify-center mt-8">
              <Button className="rounded-full border border-[#1A2E1A] text-[#1A2E1A] hover:bg-[#1A2E1A] hover:text-white transition-colors px-6">
                Read All Entries <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: "The Anatomy of a Signature Scent", img: "/images/journal-1.png" },
              { title: "Masculinity, Redefined", img: "/images/journal-2.png" },
              { title: "The Evening Ritual", img: "/images/journal-3.png" },
              { title: "Scent After Dark", img: "/images/hero-bg.png" }
            ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[3/4] rounded-xl overflow-hidden mb-4 relative">
                  <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#1A2E1A] mb-2 group-hover:underline decoration-1 underline-offset-4">{item.title}</h3>
                <p className="text-xs text-gray-500 line-clamp-2">Exploring the depths of olfactory art and the psychology behind attraction.</p>
                <span className="text-xs font-bold text-[#1A2E1A] mt-3 inline-block border-b border-[#1A2E1A]">Read More</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Image */}
      <section className="h-[80vh] relative overflow-hidden">
        <img
          src="/images/journal-1.png"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-[#1A2E1A]/40 mix-blend-multiply" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <span className="font-serif text-2xl italic mb-2 block">Parfum</span>
            <h2 className="font-serif text-6xl font-bold">HN Perfumes</h2>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
