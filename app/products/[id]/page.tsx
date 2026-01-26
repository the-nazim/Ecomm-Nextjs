'use client';

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Product } from "../../types";
import { fetchProductsById } from "../../utils/api";

export default function ProductDetails() {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);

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
            <button>Add to Cart</button>
        </div>
  );
}