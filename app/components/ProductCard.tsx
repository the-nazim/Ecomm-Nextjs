import { Product } from "../types";
import Link from "next/link";

type Props = { product: Product };

export default function ProductCard({ product}: Props) {
    return (
        <div className="broder p-4">
            <img src={product.image} alt={product.title} className="w-full h-40 object-contain" />
            <h3 className="font-bold">{product.title}</h3>
            <p>${product.price}</p>
            <Link href={`/products/${product.id}`}>View Details</Link>
        </div>
    );
}