import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product from '@/models/Product';

const seedProducts = [
    {
        name: "Golden Oud",
        slug: "golden-oud",
        description: "An opulent and mysterious fragrance that captures the essence of Arabian nights. Rich oud wood is blended with warm amber and sweet vanilla for a scent that is both powerful and seductive.",
        price: 120,
        salePrice: 95,
        images: ["https://images.unsplash.com/photo-1594035910387-406691aa6981?w=800&auto=format&fit=crop&q=80"],
        category: "Unisex",
        brand: "HN Exclusives",
        gender: "Unisex",
        stock: 50,
        notes: {
            top: ["Bergamot", "Saffron"],
            middle: ["Rose", "Oud Wood"],
            base: ["Amber", "Vanilla", "Musk"]
        }
    },
    {
        name: "Midnight Rose",
        slug: "midnight-rose",
        description: "A romantic and intoxicating blend of velvety roses and dark fruits. This fragrance evokes the mystery and allure of a moonlit garden.",
        price: 85,
        images: ["https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&auto=format&fit=crop&q=80"],
        category: "Women",
        brand: "L'Elixir",
        gender: "Women",
        stock: 30,
        notes: {
            top: ["Blackcurrant", "Raspberry"],
            middle: ["Rose Absolute", "Jasmine"],
            base: ["Patchouli", "Benzoin"]
        }
    },
    {
        name: "Oceanic Breeze",
        slug: "oceanic-breeze",
        description: "Fresh, crisp, and invigorating. Oceanic Breeze captures the spirit of the sea with aquatic notes, citrus, and a hint of woody driftwood.",
        price: 110,
        images: ["https://images.unsplash.com/photo-1523293188086-b469956fa79c?w=800&auto=format&fit=crop&q=80"],
        category: "Men",
        brand: "Aqua Pura",
        gender: "Men",
        stock: 40,
        notes: {
            top: ["Lemon", "Sea Salt"],
            middle: ["Sage", "Geranium"],
            base: ["Driftwood", "Ambergris"]
        }
    }
];

export async function GET() {
    try {
        await dbConnect();

        // Clear existing products
        await Product.deleteMany({});

        // Insert seed products
        await Product.insertMany(seedProducts);

        return NextResponse.json({ message: "Database seeded successfully", count: seedProducts.length });
    } catch (error) {
        console.error("Seeding error:", error);
        return NextResponse.json({ error: "Failed to seed database" }, { status: 500 });
    }
}
