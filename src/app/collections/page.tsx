"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const collections = [
    {
        id: "signature",
        name: "Signature Collection",
        description: "Our definitive scents, crafted to leave a lasting impression.",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&auto=format&fit=crop&q=80"
    },
    {
        id: "private-blend",
        name: "Private Blend",
        description: "Exclusive, artisanal fragrances for the true connoisseur.",
        image: "https://images.unsplash.com/photo-1594035910387-406691aa6981?w=800&auto=format&fit=crop&q=80"
    },
    {
        id: "summer-edits",
        name: "Summer Edits",
        description: "Light, fresh, and invigorating scents for the warmer months.",
        image: "https://images.unsplash.com/photo-1523293188086-b469956fa79c?w=800&auto=format&fit=crop&q=80"
    },
    {
        id: "oud-intense",
        name: "Oud Intense",
        description: "Deep, woody, and mysterious. The essence of the Orient.",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80"
    }
]

export default function CollectionsPage() {
    return (
        <main className="min-h-screen flex flex-col bg-white">
            <Navbar />

            <div className="bg-black text-white py-32">
                <div className="container mx-auto px-4 text-center">
                    <span className="text-gold uppercase tracking-widest text-sm font-medium">Discover</span>
                    <h1 className="font-serif text-5xl md:text-6xl font-bold mt-4">Our Collections</h1>
                </div>
            </div>

            <div className="container mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {collections.map((collection, index) => (
                        <div key={collection.id} className={`flex flex-col ${index % 2 === 1 ? 'md:flex-col-reverse' : ''}`}>
                            <div className="relative aspect-[4/3] overflow-hidden group">
                                <img
                                    src={collection.image}
                                    alt={collection.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                            </div>
                            <div className="py-8 text-center md:text-left">
                                <h2 className="font-serif text-3xl font-bold mb-3">{collection.name}</h2>
                                <p className="text-gray-500 mb-6 max-w-md">{collection.description}</p>
                                <Link href={`/shop?collection=${collection.id}`}>
                                    <Button variant="outline" className="border-black hover:bg-black hover:text-white">
                                        Explore Collection
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    )
}
