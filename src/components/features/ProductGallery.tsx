"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface ProductGalleryProps {
    images: string[]
}

export function ProductGallery({ images }: ProductGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(0)

    if (!images || images.length === 0) {
        return <div className="bg-gray-200 aspect-square rounded-lg flex items-center justify-center">No Image</div>
    }

    return (
        <div className="flex flex-col md:flex-row gap-4">
            {/* Thumbnails - Left on desktop, bottom on mobile */}
            <div className="flex md:flex-col order-2 md:order-1 gap-4 overflow-x-auto md:overflow-visible">
                {images.map((img, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={cn(
                            "relative flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-colors",
                            selectedImage === index ? "border-gold" : "border-transparent"
                        )}
                    >
                        <img src={img} alt={`Thumbnail ${index}`} className="object-cover w-full h-full" />
                    </button>
                ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 order-1 md:order-2">
                <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group">
                    <img
                        src={images[selectedImage]}
                        alt="Product Image"
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                </div>
            </div>
        </div>
    )
}
