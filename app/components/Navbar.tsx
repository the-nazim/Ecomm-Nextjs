'use client';

import Link from "next/link";
import { useCart } from "../context/cartContext";
import { useEffect, useState } from "react";
import axios from "axios";

type User = {
    userId: string;
    email: string;
}

export default function Navbar() {
    const { cart } = useCart();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        axios
            .get('/api/auth/me')
            .then(res => setUser(res.data))
            .catch(() => setUser(null));
    }, []);

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <nav className="flex items-center justify-between px-6 py-4 shadow-md">
        {/* Left: Logo */}
            <Link href="/" className="text-xl font-bold">
                🛒Shop
            </Link>

        {/* Right: Links */}
        <div className="flex items-center gap-6">
            <Link href="/">Home</Link>
            <Link href="/cart">Cart ({totalItems})</Link>

            {user ? (
                <Link href="/home">👤</Link>
                ) : (
                <Link href="/login">👤</Link>
            )}
        </div>
        </nav>
    );
}