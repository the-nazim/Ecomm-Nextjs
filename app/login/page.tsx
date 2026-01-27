'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        await axios.post('/api/auth/login', {email, password});
        router.push('/dashboard');
    };

    return (
        <form onSubmit={submit} className="p-6 max-w-md mx-auto flex flex-col gap-3">
            <h1 className="text-xl font-bold">Login</h1>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
            <button className="bg-black text-white py-2">Login</button>
        </form>
    );
}