"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"

export function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-[#1A2E1A] text-white">
            {/* Background Image - Moody Nature */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/images/hero-bg.png"
                    className="w-full h-full object-cover opacity-60"
                    alt="Nature Background"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2E1A] via-transparent to-black/30" />
            </div>

            {/* Central Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">

                {/* Floating Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                >
                    <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-xs font-medium tracking-widest uppercase border border-white/20">
                        Eau de Parfum — Dark Sage
                    </span>
                </motion.div>

                {/* Central Bottle Image (Simulated with absolute positioning or standard flow appropriate for mobile) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-8 relative w-64 h-64 md:w-80 md:h-80"
                >
                    {/* Placeholder for the central bottle product shot */}
                    <img
                        src="/images/hero-bottle.png"
                        className="w-full h-full object-contain drop-shadow-2xl brightness-110"
                        alt="Signature Bottle"
                    />
                </motion.div>

                {/* Main Headline */}
                <motion.h1
                    className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight drop-shadow-lg leading-none"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    PRESENCE, WITHOUT <br className="hidden md:block" />
                    <span className="text-white/90">PERMISSION.</span>
                </motion.h1>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 items-center"
                >
                    <Link href="/shop">
                        <Button className="bg-white text-[#1A2E1A] hover:bg-white/90 px-8 py-6 rounded-full text-sm font-bold uppercase tracking-widest flex items-center gap-2 transition-all hover:scale-105">
                            Discover the Scent <ArrowRight size={16} />
                        </Button>
                    </Link>
                    <Link href="/collections">
                        <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center bg-white/5 backdrop-blur-sm cursor-pointer hover:bg-white/10 transition-colors">
                            <ArrowRight size={16} className="-rotate-45" />
                        </div>
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
