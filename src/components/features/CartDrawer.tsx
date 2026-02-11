"use client"

import { useCart } from "@/context/CartContext"
import { Button } from "@/components/ui/button"
import { X, Trash2, ShoppingBag } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { useEffect } from "react"

export function CartDrawer() {
    const { items, isOpen, toggleCart, removeItem, total } = useCart()

    // Prevent scrolling when cart is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "unset"
        }
    }, [isOpen])

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col"
                    >
                        <div className="flex items-center justify-between p-4 border-b border-gray-100">
                            <h2 className="font-serif text-xl font-medium flex items-center gap-2">
                                <ShoppingBag size={20} /> Shopping Cart
                            </h2>
                            <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                                    <ShoppingBag size={48} className="mb-4 opacity-20" />
                                    <p>Your cart is empty.</p>
                                    <Button variant="link" onClick={toggleCart}>Continue Shopping</Button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                                        <div className="w-20 h-20 bg-white rounded-md overflow-hidden relative border border-gray-200">
                                            <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-medium text-sm">{item.name}</h3>
                                            <p className="text-xs text-gray-500 mb-2">Quantity: {item.quantity}</p>
                                            <div className="flex items-center justify-between">
                                                <span className="font-medium">${item.price * item.quantity}</span>
                                                <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className="p-4 border-t border-gray-100 bg-white">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-serif text-xl font-bold">${total}</span>
                                </div>
                                <p className="text-xs text-center text-gray-400 mb-4">Shipping and taxes calculated at checkout.</p>
                                <Link href="/checkout" onClick={toggleCart}>
                                    <Button variant="luxury" className="w-full h-12">Checkout</Button>
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
