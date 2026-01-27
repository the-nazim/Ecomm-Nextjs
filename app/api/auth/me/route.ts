import { NextResponse } from "next/server";
import { getUserFromCookie } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/models/Users";

export async function GET() {
    const payload = await getUserFromCookie();

    if(!payload) {
        return NextResponse.json({error: 'Unauthorized'}, { status: 401});
    }

    await connectDB();
    const user = await User.findById(payload.userId).select('-password');

    return NextResponse.json(user);
}