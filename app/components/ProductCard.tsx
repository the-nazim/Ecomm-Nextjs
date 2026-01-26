import { Product } from "../types";
import Link from "next/link";
import { useCart } from "../context/cartContext";

type Props = { product: Product };

export default function ProductCard({ product}: Props) {
    const { addToCart } = useCart();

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

            {/* ✅ 2. Button goes inside JSX */}
            <button
            onClick={() => addToCart(product)}
            className="bg-black text-white px-3 py-1 rounded"
            >
            Add to Cart
            </button>
        </div>
        </div>
    );
}