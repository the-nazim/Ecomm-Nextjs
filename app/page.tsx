'use client';

import { useState, useEffect } from "react";
import { Product } from "./types";
import { fetchProducts } from "./utils/api";
import ProductCard from "./components/ProductCard";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setError("Failed to load products"))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return <p className="p-4">Loading...</p>;

  if(error)
    return <p className="p-4 text-red-600">{error}</p>;

  return (
    <main className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </main>
  )
}