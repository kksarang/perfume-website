"use client"

import { useParams } from "next/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { ProductGallery } from "@/components/features/ProductGallery"
import { FragranceNotes } from "@/components/features/FragranceNotes"
import { Button } from "@/components/ui/button"
import { Star, Truck, ShieldCheck, RefreshCcw } from "lucide-react"
import { useCart } from "@/context/CartContext"

// Dummy product data
const productData = {
    id: "1",
    name: "Golden Oud",
    brand: "HN Exclusives",
    price: 120,
    salePrice: 95,
    description: "An opulent and mysterious fragrance that captures the essence of Arabian nights. Rich oud wood is blended with warm amber and sweet vanilla for a scent that is both powerful and seductive.",
    images: [
        "https://images.unsplash.com/photo-1594035910387-406691aa6981?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80",
    ],
    notes: {
        top: ["Bergamot", "Saffron"],
        middle: ["Rose", "Oud Wood"],
        base: ["Amber", "Vanilla", "Musk"]
    }
}

export default function ProductPage() {
    const params = useParams()
    // In a real app, fetch product by params.id
    const product = productData
    const { addItem } = useCart()

    return (
        <main className="min-h-screen flex flex-col bg-white">
            <Navbar />

            <div className="container mx-auto px-4 py-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Gallery Section */}
                    <div>
                        <ProductGallery images={product.images} />
                    </div>

                    {/* Product Details Section */}
                    <div className="space-y-8">
                        <div>
                            <span className="text-gold uppercase tracking-widest text-sm font-medium">{product.brand}</span>
                            <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 text-black">{product.name}</h1>
                            <div className="flex items-center space-x-2 mt-4">
                                <div className="flex text-gold">
                                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" />)}
                                </div>
                                <span className="text-sm text-gray-400">(24 Reviews)</span>
                            </div>
                        </div>

                        <div className="flex items-end gap-4">
                            {product.salePrice ? (
                                <>
                                    <span className="text-3xl font-medium text-black">${product.salePrice}</span>
                                    <span className="text-xl text-gray-400 line-through">${product.price}</span>
                                    <span className="bg-gold/10 text-gold-dark text-xs px-2 py-1 rounded font-medium">Save ${product.price - product.salePrice}</span>
                                </>
                            ) : (
                                <span className="text-3xl font-medium text-black">${product.price}</span>
                            )}
                        </div>

                        <p className="text-gray-600 leading-relaxed text-lg">
                            {product.description}
                        </p>

                        {/* Sizes */}
                        <div>
                            <h3 className="font-medium mb-3 text-sm uppercase tracking-wide">Size</h3>
                            <div className="flex space-x-3">
                                {['50ml', '100ml'].map((size) => (
                                    <button
                                        key={size}
                                        className="px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors text-sm font-medium"
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Add to Cart */}
                        <div className="flex gap-4 pt-4 border-t border-gray-100">
                            <div className="w-32 border border-gray-300 flex items-center justify-between px-4">
                                <button className="text-xl">-</button>
                                <span className="font-medium">1</span>
                                <button className="text-xl">+</button>
                            </div>
                            <Button
                                variant="gold"
                                size="lg"
                                className="flex-1"
                                onClick={() => addItem({ ...product, quantity: 1, image: product.images[0] })}
                            >
                                Add to Cart
                            </Button>
                        </div>

                        {/* Delivery Info */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-gray-500 pt-6">
                            <div className="flex items-center gap-2">
                                <Truck size={18} className="text-gold" />
                                <span>Free Shipping over $100</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <ShieldCheck size={18} className="text-gold" />
                                <span>Secure Payment</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <RefreshCcw size={18} className="text-gold" />
                                <span>30 Days Return</span>
                            </div>
                        </div>

                        {/* Notes Visual */}
                        <div className="pt-8 border-t border-gray-100">
                            <h3 className="font-serif text-xl font-medium mb-6">Fragrance Notes</h3>
                            <div className="grid grid-cols-3 gap-4">
                                <FragranceNotes type="Top" notes={product.notes.top} />
                                <FragranceNotes type="Middle" notes={product.notes.middle} />
                                <FragranceNotes type="Base" notes={product.notes.base} />
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}
