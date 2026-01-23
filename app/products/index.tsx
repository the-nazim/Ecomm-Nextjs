import { useEffect, useState } from "react";
import { Product } from "../types";
import { fetchProducts } from "../utils/api";
import ProductCard from "../components/ProductCard";

export default function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetchProducts().then(setProducts);
    }, []);

    return (
        <div className="grid grid-cols-4 gap-4 p-4">
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}