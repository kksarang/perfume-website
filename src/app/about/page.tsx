"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

export default function AboutPage() {
    return (
        <main className="min-h-screen flex flex-col bg-white">
            <Navbar />

            {/* Hero */}
            <div className="relative py-32 md:py-48 bg-zinc-100 flex items-center justify-center">
                <div className="absolute inset-0 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1600&auto=format&fit=crop&q=80"
                        alt="Perfume Background"
                        className="w-full h-full object-cover opacity-20"
                    />
                </div>
                <div className="relative z-10 text-center max-w-3xl px-4">
                    <span className="text-gold uppercase tracking-widest text-sm font-medium mb-4 block">The Story</span>
                    <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Crafting Memories Through Scent</h1>
                    <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                        HN Perfumes was born from a passion for the evocative power of fragrance. We believe that a scent is more than just an accessory; it is a signature, a memory, and an art form.
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="font-serif text-3xl font-bold mb-6">Our Philosophy</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            We are dedicated to sourcing the finest ingredients from around the world. From the roses of Grasse to the Ouds of the East, every note is selected for its purity and character.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Our master perfumers blend these precious materials with patience and precision, honoring traditional methods while embracing modern innovation. The result is a collection of fragrances that are complex, enduring, and utterly distinctive.
                        </p>
                    </div>
                    <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative">
                        <img
                            src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80"
                            alt="Perfume Ingredients"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}
