import axios from "axios";
import { Product } from "../types";

type DummyResponse = {
  products: Product[];
};

export const fetchProducts = async (): Promise<Product[]> => {
    // const {data} = await axios.get<Product[]>("https://fakestoreapi.com/products");
    const {data} = await axios.get<DummyResponse>("https://dummyjson.com/products");
    return data.products;
}

export const fetchProductsById = async (id: string): Promise<Product> => {
    const {data} = await axios.get<Product>(`https://dummyjson.com/products/${id}`);
    return data;
}