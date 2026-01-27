import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function getUserFromCookie() {
    const cookieStore = await cookies();
    const token  = cookieStore.get('token')?.value;

    if(!token)
        return null;

    try {
        return jwt.verify(token, process.env.JWT_SECRET!) as {
            userId: string;
            role: string;
        };
    } catch {
        return null;
    }
}