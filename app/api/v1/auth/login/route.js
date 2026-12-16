import { NextResponse } from "next/server"
import pool from "@/lib/db/db"
import { verifyHash } from "@/service/bcrypt"
import { SignJWT } from "jose"
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function POST(request, response) {
    const { email, password, loginType } = await request.json()

    if (!email || !password || !loginType) {
        return NextResponse.json({ message: "Your Credintial are not support" }, { status: 500 })
    }

    let res
    if (loginType === "admin") {
        const adquery = `SELECT * FROM admin WHERE email =? `;
        [res] = await pool.execute(adquery, [email])
    } else if (loginType === "teacher") {
        const stquery = `SELECT * FROM staff WHERE email =? `;
        [res] = await pool.execute(stquery, [email])
    } else if (loginType === "student") {
        const query = `SELECT * FROM student WHERE email =? `;
        [res] = await pool.execute(query, [email])
    } else {
        return NextResponse.json({ message: "Your Credential Type not Valied" }, { status: 500 })
    }

    if (!res || !res[0]) {
        return NextResponse.json({ message: "Your Requested are not work this time" }, { status: 500 })
    }

    const psMatch = await verifyHash(password, res[0].password)
    if (!psMatch) {
        return NextResponse.json({ message: "Password not match" }, { status: "404" })
    }

    const payload = { uuid: res[0].uuid, username: res[0].username, name: res[0].name, role: res[0].role }

    const token = await new SignJWT(payload).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('24h').sign(secret)
    const cookieStore = await cookies()

    cookieStore.set('accessToken', token, {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 60 * 60 * 24,
    })

    return NextResponse.json({ message: "Requested are Succesfull",route:payload.role }, { status: 200 })
}