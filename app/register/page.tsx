'use client';

import { useState } from "react";
import axios from "axios";

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        await axios.post('api/auth/register', { email, password });
        alert('Registered! Now login.');
    };

    return (
        <form onSubmit={submit} className="p-6 max-w-md mx-auto flex flex-col gap-3">
            <h1 className="text-xl font-bold">Register</h1>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
            <button className="bg-black text-white py-2">Register</button>
        </form>
    );
}