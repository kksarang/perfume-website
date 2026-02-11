"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { ShopFilters } from "@/components/features/ShopFilters"
import { ProductCard } from "@/components/features/ProductCard"
import { Button } from "@/components/ui/button"
import { Filter } from "lucide-react"

// Dummy data
const products = [
    { id: "1", name: "Golden Oud", brand: "HN Exclusives", price: 120, salePrice: 95, category: "Unisex", image: "https://images.unsplash.com/photo-1594035910387-406691aa6981?w=800&auto=format&fit=crop&q=60" },
    { id: "2", name: "Midnight Rose", brand: "L'Elixir", price: 85, category: "Women", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&auto=format&fit=crop&q=60" },
    { id: "3", name: "Oceanic Breeze", brand: "Aqua Pura", price: 110, category: "Men", image: "https://images.unsplash.com/photo-1523293188086-b469956fa79c?w=800&auto=format&fit=crop&q=60" },
    { id: "4", name: "Amber Wood", brand: "HN Exclusives", price: 145, category: "Unisex", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=60" },
    { id: "5", name: "Velvet Orchid", brand: "L'Elixir", price: 95, category: "Women", image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&auto=format&fit=crop&q=60" },
    { id: "6", name: "Cedar & Spice", brand: "Aqua Pura", price: 130, category: "Men", image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&auto=format&fit=crop&q=60" },
]

export default function ShopPage() {
    return (
        <main className="min-h-screen flex flex-col bg-white">
            <Navbar />

            {/* Header */}
            <div className="relative bg-black text-white py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 opacity-40">
                    <img
                        src="https://images.unsplash.com/photo-1557827983-012eb6ea8dc1?q=80&w=2576&auto=format&fit=crop"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative container mx-auto px-4 text-center z-10">
                    <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">The Collection</span>
                    <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">Shop Fragrances</h1>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                        Explore our exclusive collection of premium perfumes, designed to captivate and inspire.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
                {/* Sidebar Filters - Desktop */}
                <aside className="w-full md:w-64 flex-shrink-0 hidden md:block">
                    <ShopFilters />
                </aside>

                {/* Mobile Filter Toggle */}
                <div className="md:hidden mb-6">
                    <Button variant="outline" className="w-full flex items-center justify-between">
                        <span>Filters</span>
                        <Filter size={16} />
                    </Button>
                </div>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="mb-6 flex justify-between items-center">
                        <span className="text-sm text-gray-500">Showing {products.length} results</span>
                        <select className="border-gray-300 rounded-md text-sm p-2 bg-transparent">
                            <option>Sort by: Newest</option>
                            <option>Sort by: Price Low to High</option>
                            <option>Sort by: Price High to Low</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                {...product}
                            />
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-12 flex justify-center space-x-2">
                        <Button variant="outline" size="sm" disabled>Previous</Button>
                        <Button variant="gold" size="sm">1</Button>
                        <Button variant="outline" size="sm">2</Button>
                        <Button variant="outline" size="sm">3</Button>
                        <Button variant="outline" size="sm">Next</Button>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}
