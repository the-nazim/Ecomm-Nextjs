import { NextResponse } from "next/server";
import { getUserFromCookie } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/models/Users";

export async function GET() {
    const payload = await getUserFromCookie();
    if (!payload || payload.role !== 'admin') {
        return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    await connectDB();
    const users = await User.find().select('-password');

    return NextResponse.json(users);
}
