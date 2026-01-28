import { Product } from "../types";
import Link from "next/link";
import { useCart } from "../context/cartContext";
import { useEffect, useState } from "react";
import axios from "axios";

type Props = { product: Product };
type User = {
    userId: string;
    email: string;
}

export default function ProductCard({ product}: Props) {
    const { addToCart } = useCart();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        axios
            .get('/api/auth/me')
            .then(res => setUser(res.data))
            .catch(() => setUser(null));
    }, []);

    return (
        <div className="border p-4 rounded">
        <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-40 object-contain"
        />

        <h3 className="font-semibold mt-2">{product.title}</h3>
        <p className="text-sm text-gray-600">${product.price}</p>

        <div className="flex gap-2 mt-3">
            <Link href={`/products/${product.id}`} className="text-blue-600">
            View
            </Link>

            {user ? (
            <button onClick={() => addToCart(product)}
                className="bg-black text-white px-3 py-1 rounded">
                Add to Cart
            </button>
            ) : (
             <Link href="/login" className="bg-black text-white px-3 py-1 rounded">
             Login to Add
             </Link>
            )}
        </div>
        </div>
    );
}