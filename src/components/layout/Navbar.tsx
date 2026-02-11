import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Search, ShoppingBag, User, Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/AuthContext"
import { useCart } from "@/context/CartContext"

const navLinks = [
    { name: "Shop", href: "/shop" },
    { name: "Collection", href: "/collections" },
    { name: "Journal", href: "/about" },
]

export function Navbar() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
    const { scrollY } = useScroll()
    const pathname = usePathname()
    const { user } = useAuth()
    const { items, toggleCart } = useCart()

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) {
            setIsScrolled(true)
        } else {
            setIsScrolled(false)
        }
    })

    const isHome = pathname === "/"
    const textColor = !isScrolled && isHome ? "text-white" : "text-[#1A2E1A]"
    const bgColor = !isScrolled && isHome ? "bg-transparent" : "bg-white/95 backdrop-blur-md shadow-sm"

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4",
                bgColor
            )}
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between">

                    {/* Left: Menu & Links */}
                    <div className="flex items-center gap-6">
                        <button className={cn("p-2", textColor)}>
                            <Menu size={24} />
                        </button>
                        <nav className="hidden md:flex items-center gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={cn("text-xs uppercase tracking-widest font-medium hover:opacity-70 transition-opacity", textColor)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Center: Brand */}
                    <Link href="/" className="absolute left-1/2 -translate-x-1/2">
                        <h1 className={cn("font-serif text-2xl font-bold tracking-tight", textColor)}>
                            HN PERFUMES
                        </h1>
                    </Link>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-4">
                        <Link href="/about" className="hidden md:block">
                            <Button className={cn("rounded-full px-6 py-1 h-9 text-xs uppercase tracking-widest font-bold transition-all",
                                !isScrolled && isHome ? "bg-white text-black hover:bg-white/90" : "bg-[#1A2E1A] text-white hover:bg-[#1A2E1A]/90"
                            )}>
                                Get in touch
                            </Button>
                        </Link>

                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className={textColor} onClick={toggleCart}>
                                <ShoppingBag size={20} />
                                {items.length > 0 && (
                                    <span className="absolute top-0 right-0 h-2 w-2 bg-[#D4AF37] rounded-full" />
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}
