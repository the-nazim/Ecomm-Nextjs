'use client';

import Link from "next/link";
import { useCart } from "../context/cartContext";

export default function Navbar() {
    const { cart } = useCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <nav className="flex items-center justify-between px-6 py-4 shadow-md">
            <Link href="/" className="text-xl font-bold">
                🛒Shop
            </Link>

            <div className="flex items-center gap-6">
                <Link href="/">Home</Link>
                <Link href="/cart">Cart ({totalItems})</Link>
                <Link href="/account">👤</Link>
            </div>
        </nav>
    );
}