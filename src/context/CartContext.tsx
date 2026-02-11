"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

type CartItem = {
    id: string
    name: string
    price: number
    image: string
    quantity: number
}

interface CartContextType {
    items: CartItem[]
    isOpen: boolean
    toggleCart: () => void
    addItem: (item: CartItem) => void
    removeItem: (id: string) => void
    total: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])
    const [isOpen, setIsOpen] = useState(false)
    const [total, setTotal] = useState(0)

    // Hydrate from local storage
    useEffect(() => {
        const savedCart = localStorage.getItem("cart")
        if (savedCart) {
            setItems(JSON.parse(savedCart))
        }
    }, [])

    useEffect(() => {
        const newTotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
        setTotal(newTotal)
        localStorage.setItem("cart", JSON.stringify(items))
    }, [items])

    const toggleCart = () => setIsOpen((prev) => !prev)

    const addItem = (newItem: CartItem) => {
        setItems((prev) => {
            const existing = prev.find((item) => item.id === newItem.id)
            if (existing) {
                return prev.map((item) =>
                    item.id === newItem.id ? { ...item, quantity: item.quantity + 1 } : item
                )
            }
            return [...prev, { ...newItem, quantity: 1 }]
        })
        setIsOpen(true)
    }

    const removeItem = (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id))
    }

    return (
        <CartContext.Provider value={{ items, isOpen, toggleCart, addItem, removeItem, total }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider")
    }
    return context
}
