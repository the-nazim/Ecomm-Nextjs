export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    category: string;
    thumbnail: string;
    image: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
}