import Link from "next/link"
import React from "react"
import { ShoppingBag, Eye, Star, Plus, ImageOff } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useCart } from "@/context/CartContext"

interface ProductCardProps {
    id: string
    name: string
    brand: string
    price: number
    salePrice?: number
    image: string
    category: string
    className?: string
}

export function ProductCard({
    id,
    name,
    brand,
    price,
    salePrice,
    image,
    category,
    className,
}: ProductCardProps) {
    const { addItem } = useCart()
    const [imgError, setImgError] = React.useState(false)

    return (
        <div className={cn("group rounded-2xl bg-white border border-gray-100 p-6 transition-all hover:shadow-xl hover:border-[#1A2E1A]/20", className)}>
            {/* Header: Brand & Tag */}
            <div className="flex justify-between items-start mb-4">
                {salePrice ? (
                    <span className="bg-[#D4AF37] text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">
                        Sale
                    </span>
                ) : <div />}

                {/* Add Button (Circular) */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        addItem({ id, name, price, image, quantity: 1 });
                    }}
                    className="w-8 h-8 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-500 hover:bg-[#1A2E1A] hover:text-white transition-colors"
                >
                    <Plus size={16} />
                </button>
            </div>

            {/* Product Image - Centered and Floating */}
            <div className="aspect-square relative mb-6 flex items-center justify-center">
                <Link href={`/product/${id}`} className="w-full h-full flex items-center justify-center">
                    <div className="w-4/5 h-4/5 relative transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-2 flex items-center justify-center">
                        {image && !imgError ? (
                            <img
                                src={image}
                                alt={name}
                                className="object-contain w-full h-full drop-shadow-sm"
                                onError={() => setImgError(true)}
                            />
                        ) : (
                            <div className="w-full h-full bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                                <ImageOff size={32} />
                            </div>
                        )}
                    </div>
                </Link>
            </div>

            {/* Details */}
            <div className="text-left">
                <h3 className="font-serif text-xl font-bold text-[#1A2E1A] mb-1 leading-tight">
                    <Link href={`/product/${id}`}>{name}</Link>
                </h3>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-3">{brand}</p>

                <div className="flex items-center gap-2 font-medium">
                    <div className="flex text-[#D4AF37]">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={10} fill="currentColor" />)}
                    </div>
                    <span className="text-xs text-gray-400">(4.0)</span>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                    {salePrice ? (
                        <>
                            <span className="text-[#1A2E1A] font-bold text-lg">${salePrice}</span>
                            <span className="text-gray-400 line-through text-sm">${price}</span>
                        </>
                    ) : (
                        <span className="text-[#1A2E1A] font-bold text-lg">${price}</span>
                    )}
                </div>
            </div>
        </div>
    )
}
