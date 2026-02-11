"use client"

import { useState } from "react"
import { useCart } from "@/context/CartContext"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Check, CreditCard, Truck } from "lucide-react"

export default function CheckoutPage() {
    const { items, total } = useCart()
    const [step, setStep] = useState(1)

    // Form states
    const [address, setAddress] = useState({ street: "", city: "", zip: "", country: "" })
    const [payment, setPayment] = useState({ cardName: "", cardNumber: "", exp: "", cvv: "" })

    const steps = [
        { id: 1, title: "Shipping", icon: Truck },
        { id: 2, title: "Payment", icon: CreditCard },
        { id: 3, title: "Confirmation", icon: Check },
    ]

    const handleNext = () => setStep((prev) => Math.min(prev + 1, 3))
    const handleBack = () => setStep((prev) => Math.max(prev - 1, 1))

    return (
        <main className="min-h-screen flex flex-col bg-zinc-50">
            <Navbar />

            <div className="container mx-auto px-4 py-32">
                <h1 className="font-serif text-4xl font-bold mb-12 text-center">Checkout</h1>

                {/* Progress Steps */}
                <div className="flex justify-center mb-16">
                    <div className="flex items-center">
                        {steps.map((s, i) => (
                            <div key={s.id} className="flex items-center">
                                <div className={`flex flex-col items-center gap-2 ${step >= s.id ? "text-gold" : "text-gray-400"}`}>
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${step >= s.id ? "border-gold bg-gold text-white" : "border-gray-300"}`}>
                                        <s.icon size={20} />
                                    </div>
                                    <span className="text-sm font-medium uppercase tracking-widest">{s.title}</span>
                                </div>
                                {i < steps.length - 1 && (
                                    <div className={`w-24 h-[2px] mx-4 ${step > s.id ? "bg-gold" : "bg-gray-200"}`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
                    {/* Left Column: Form */}
                    <div className="lg:col-span-2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white p-8 rounded-xl shadow-sm border border-gray-100"
                        >
                            {step === 1 && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-serif font-bold mb-6">Shipping Address</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs uppercase font-bold text-gray-500">First Name</label>
                                            <input type="text" className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-gold transition-colors" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs uppercase font-bold text-gray-500">Last Name</label>
                                            <input type="text" className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-gold transition-colors" placeholder="Doe" />
                                        </div>
                                        <div className="col-span-2 space-y-2">
                                            <label className="text-xs uppercase font-bold text-gray-500">Street Address</label>
                                            <input type="text" className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-gold transition-colors" placeholder="123 Luxury Lane" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs uppercase font-bold text-gray-500">City</label>
                                            <input type="text" className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-gold transition-colors" placeholder="New York" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs uppercase font-bold text-gray-500">Zip Code</label>
                                            <input type="text" className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-gold transition-colors" placeholder="10001" />
                                        </div>
                                    </div>
                                    <div className="flex justify-end pt-6">
                                        <Button onClick={handleNext} variant="gold" size="lg">Continue to Payment</Button>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-serif font-bold mb-6">Payment and Delivery</h2>
                                    <p className="text-gray-500 mb-4">Secure SSL Encrypted Connection</p>

                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-xs uppercase font-bold text-gray-500">Card Number</label>
                                            <input type="text" className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-gold transition-colors" placeholder="0000 0000 0000 0000" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-xs uppercase font-bold text-gray-500">Expiry</label>
                                                <input type="text" className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-gold transition-colors" placeholder="MM/YY" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs uppercase font-bold text-gray-500">CVV</label>
                                                <input type="text" className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-gold transition-colors" placeholder="123" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-between pt-6">
                                        <Button onClick={handleBack} variant="outline" size="lg">Back</Button>
                                        <Button onClick={handleNext} variant="gold" size="lg">Place Order</Button>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Check size={40} />
                                    </div>
                                    <h2 className="text-3xl font-serif font-bold mb-4">Order Confirmed!</h2>
                                    <p className="text-gray-500 mb-8">Thank you for your purchase. A confirmation email has been sent.</p>
                                    <Button variant="outline" className="border-black">Return to Home</Button>
                                </div>
                            )}
                        </motion.div>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-32">
                            <h3 className="font-serif text-xl font-bold mb-6">Order Summary</h3>
                            <div className="space-y-4 mb-6">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden">
                                            <img src={item.image} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-medium text-sm">{item.name}</p>
                                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                            <p className="text-sm font-bold text-gold">${item.price * item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-gray-100 pt-4 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Subtotal</span>
                                    <span>${total}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold border-t border-gray-100 pt-4 mt-4">
                                    <span>Total</span>
                                    <span>${total}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}
