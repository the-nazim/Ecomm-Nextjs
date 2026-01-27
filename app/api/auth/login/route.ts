import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import { User } from "@/models/Users";

export async function POST(req: Request) {
    const {email, password} = await req.json();

    await connectDB();

    const user = await User.findOne({email});
    if(!user) {
        return NextResponse.json({error: 'Invalid credentials'}, {status: 401});
    }
    
    const token = jwt.sign(
        {userId: user._id, role: user.role},
        process.env.JWT_SECRET!,
        {expiresIn: '1h'}
    );

    const res = NextResponse.json({ success: true });
    res.cookies.set('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/'
    });

    return res;
}