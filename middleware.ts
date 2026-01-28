import { NextResponse, NextRequest } from "next/server";
import jwt  from "jsonwebtoken";

export default function middleware(req: NextRequest) {
    const token = req.cookies.get('token')?.value;
    
    if (!token) {
        return NextResponse.redirect(new URL('/login', req.url));
    }

    try {
        jwt.verify(token, process.env.JWT_SECRET!);
        return NextResponse.next();
    } catch {
        return NextResponse.redirect(new URL('/login', req.url));
    }
}

export const config = {
    matcher: ['/cart/:path*', '/account/:path*', '/dashboard/:path*'],
};