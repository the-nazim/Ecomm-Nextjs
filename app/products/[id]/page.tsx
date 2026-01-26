'use client';

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Product } from "../../types";
import { fetchProductsById } from "../../utils/api";
import { useCart } from "@/app/context/cartContext";

export default function ProductDetails() {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const { addToCart } = useCart();

    useEffect(() => {
        if (id) fetchProductsById(id as string).then(setProduct);
    }, [id]);

    if (!product) return <div>Loading...</div>;

    return (
        <div className="p-4">
            <img src={product.thumbnail} alt={product.title} className="w-64 h-64"/>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}
                className="mt-6 bg-black text-white px-6 py-2 rounded">
                Add to Cart
            </button>
        </div>
  );
}