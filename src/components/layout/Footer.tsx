import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-black text-white pt-16 pb-8 border-t border-zinc-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand Column */}
                    <div className="space-y-4">
                        <h2 className="font-serif text-2xl font-bold tracking-wider text-white">HN PERFUMES</h2>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Experience the essence of luxury with our curated collection of premium fragrances. Distinctive, elegant, and timeless.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <Link href="#" className="text-gray-400 hover:text-gold transition-colors">
                                <Instagram size={20} />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-gold transition-colors">
                                <Facebook size={20} />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-gold transition-colors">
                                <Twitter size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* Shop Column */}
                    <div>
                        <h3 className="font-serif text-lg font-medium mb-6 text-gold">Shop</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/shop?category=new" className="hover:text-white transition-colors">New Arrivals</Link></li>
                            <li><Link href="/shop?category=best-sellers" className="hover:text-white transition-colors">Best Sellers</Link></li>
                            <li><Link href="/shop?gender=men" className="hover:text-white transition-colors">Men's Fragrances</Link></li>
                            <li><Link href="/shop?gender=women" className="hover:text-white transition-colors">Women's Fragrances</Link></li>
                            <li><Link href="/shop?category=sets" className="hover:text-white transition-colors">Gift Sets</Link></li>
                        </ul>
                    </div>

                    {/* Support Column */}
                    <div>
                        <h3 className="font-serif text-lg font-medium mb-6 text-gold">Support</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                            <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div>
                        <h3 className="font-serif text-lg font-medium mb-6 text-gold">Newsletter</h3>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-zinc-900 border border-zinc-800 text-white px-4 py-2 text-sm focus:outline-none focus:border-gold transition-colors"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-gold text-black font-medium text-sm px-4 py-2 hover:bg-gold-dark transition-colors uppercase tracking-wide"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} HN Perfumes. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span>Visa</span>
                        <span>Mastercard</span>
                        <span>Amex</span>
                        <span>PayPal</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
