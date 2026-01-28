'use client';

import { useCart } from "../context/cartContext";

export default function cartClient() {
    const { cart } = useCart();
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    if (!cart.length) 
        return <p>Cart is empty</p>
    
    return (
        <div>
            {cart.map(item => (
                <div key={item.product.id}>
                    {item.product.title} x {item.quantity} - ${item.product.price * item.quantity}
                </div>    
            ))}
            <h2>Total: ${total}</h2>
        </div>
    )
}