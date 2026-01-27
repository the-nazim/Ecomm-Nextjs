import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { User } from "@/models/Users";

export async function POST(req: Request) {
    const {email, password} = await req.json();

    if(!email || !password) {
        return NextResponse.json({error: 'Missing fieldds'}, { status: 400});
    }

    await connectDB();

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
        email,
        password: hashed,
        role: 'user'
    });

    return NextResponse.json({id: user._id, email: user.email});
}