import axios from "axios";
import { Product } from "../types";

export const fetchProducts = async (): Promise<Product[]> => {
    const {data} = await axios.get<Product[]>("https://fakestoreapi.com/products");
    return data;
}

export const fetchProductsById = async (id: string): Promise<Product> => {
    const {data} = await axios.get<Product>(`https://fakestoreapi.com/products/${id}`);
    return data;
}