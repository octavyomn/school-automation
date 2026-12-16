import pool from "@/lib/db/db"
import { NextResponse } from "next/server"
import { DateTime } from "luxon";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function GET(request, response) {


    const query = `SELECT * FROM academic`
    const [result] = await pool.execute(query)
    if (!result) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    } else if (result[0].length === 0) {
        return NextResponse.json({ message: "No Data Found" }, { status: 200 })
    }
    return NextResponse.json({ message: "Data Found Succesfull", result: result[0] }, { status: 200 })
}
export async function POST(request, response) {
    try {
        const { name, start, end, note } = await request.json()

        if (!name || !start || !end || !note) {
            return NextResponse.json({ message: "Please Fill Your Field" }, { status: 500 })
        }

        const now = DateTime.now();

        const currentYear =DateTime.fromISO(start, { zone: "Asia/Kolkata" }).year;
        const nextYear = DateTime.fromISO(end, { zone: "Asia/Kolkata" }).year;
        const coDe = "AC-001"

        // const formattedStart = DateTime.fromISO(start, { zone: "Asia/Kolkata" }).toFormat("yyyy-MM-dd");
        // const formattedEnd = DateTime.fromISO(end, { zone: "Asia/Kolkata" }).toFormat("yyyy-MM-dd");
        const ID = `${coDe}-${currentYear}-${nextYear}`

        const cookieStore = await cookies()
        const token = cookieStore.get("accessToken")?.value
        console.log(token)
        if (!token) {
            return NextResponse.json({ message: "Your Token are not valied Pleas login again" }, { status: 404 })
        }

        const secret = new TextEncoder().encode(process.env.JWT_SECRET);
        const { payload: getDt } = await jwtVerify(token, secret)
        // console.log(getDt)


        const query = `INSERT INTO academic (academic_id,academic_code,academic_name,academic_start,academic_end,academic_note,academic_status,create_by) VALUE(?,?,?,?,?,?,?,?)`

        const [result] = await pool.execute(query, [ID, coDe, name, start, end, note ?? null, true, getDt.username ?? null])
        if (!result || !result[0].length === 0) {
            return NextResponse.json({ message: "Database error" }, { status: 500 })
        }

        return NextResponse.json({ message: "Academy create Succesfull", resultData: result[0] }, { status: 200 })

    } catch (error) {
        if (error.code === "ERR_JWT_EXPIRED" || error.code === "ERR_JWS_INVALID") {
            return NextResponse.json(
                { success: false, message: "Invalid session. Please log in again." },
                { status: 401 }
            );
        }
        if (error.code === "ER_DUP_ENTRY") {
            return NextResponse.json(
                { success: false, message: "This academic code already exists." },
                { status: 409 }
            );
        }
        return NextResponse.json(
            { success: false, message: "Internal server error. Please try again later." },
            { status: 500 }
        );
    }

}