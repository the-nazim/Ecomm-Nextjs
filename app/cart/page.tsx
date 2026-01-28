import { getUserFromCookie } from "@/lib/auth";
import { redirect } from "next/navigation";
import CartClient from "./CartClient";

export default function CartPage() {
    const user = getUserFromCookie();

    if (!user) redirect("/login");

    return <CartClient />; 
}