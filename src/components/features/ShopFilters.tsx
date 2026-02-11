import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

// Since I don't have Slider/Checkbox in ui yet, I'll implement simple HTML versions or create them.
// Plan: specific simple implementation here to save time, then refactor to UI components if needed.

export function ShopFilters() {
    const [priceRange, setPriceRange] = useState([0, 500])
    const [isCategoryOpen, setIsCategoryOpen] = useState(true)
    const [isGenderOpen, setIsGenderOpen] = useState(true)

    return (
        <div className="space-y-8">
            {/* Categories */}
            <div className="pb-6 border-b border-gray-100">
                <div
                    className="flex items-center justify-between cursor-pointer mb-4"
                    onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                >
                    <h3 className="font-serif font-medium text-lg">Categories</h3>
                    {isCategoryOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>

                {isCategoryOpen && (
                    <div className="space-y-3">
                        {['Floral', 'Woody', 'Oriental', 'Fresh', 'Spicy', 'Fruity'].map((category) => (
                            <div key={category} className="flex items-center space-x-2">
                                <input type="checkbox" id={category} className="rounded border-gray-300 text-gold focus:ring-gold" />
                                <label htmlFor={category} className="text-sm text-gray-600 hover:text-black cursor-pointer">{category}</label>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Gender */}
            <div className="pb-6 border-b border-gray-100">
                <div
                    className="flex items-center justify-between cursor-pointer mb-4"
                    onClick={() => setIsGenderOpen(!isGenderOpen)}
                >
                    <h3 className="font-serif font-medium text-lg">Gender</h3>
                    {isGenderOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>

                {isGenderOpen && (
                    <div className="space-y-3">
                        {['Men', 'Women', 'Unisex'].map((gender) => (
                            <div key={gender} className="flex items-center space-x-2">
                                <input type="checkbox" id={gender} className="rounded border-gray-300 text-gold focus:ring-gold" />
                                <label htmlFor={gender} className="text-sm text-gray-600 hover:text-black cursor-pointer">{gender}</label>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Price */}
            <div>
                <h3 className="font-serif font-medium text-lg mb-4">Price</h3>
                <div className="px-2">
                    <input
                        type="range"
                        min="0"
                        max="500"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                        className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold"
                    />
                    <div className="flex justify-between mt-2 text-sm text-gray-500">
                        <span>$0</span>
                        <span>${priceRange[1]}</span>
                    </div>
                </div>
            </div>

            <Button variant="gold" className="w-full mt-6">Apply Filters</Button>
        </div>
    )
}
