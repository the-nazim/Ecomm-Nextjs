import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Product } from "../types";
import { fetchProductsById } from "../utils/api";

export default function ProductDetils() {
    const router = useRouter();
    const { id } = router.query;
    const [product, setProduct] = useState<Product | null>(null);

    useEffect(() => {
        if (id) fetchProductsById(id as string).then(setProduct);
    }, [id]);

    if (!product) return <div>Loading...</div>;

    return (
        <div className="p-4">
            <img src={product.image} alt={product.title} className="w-64 h-64"/>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <p>${product.price}</p>
            <button>Add to Cart</button>
        </div>
  );
}