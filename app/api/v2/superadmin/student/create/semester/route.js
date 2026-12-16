import pool from "@/lib/db/db"
import { NextResponse } from "next/server"

export async function POST(request, response) {
    const { semname, acid, startMonth, endMonth } = await request.json()

    if (!semname || !acid || !startMonth || !endMonth) {
        return NextResponse.json({ message: "Please fill The Details" }, { status: 500 })
    }

    const findQuery = `SELECT * FROM semester `
    const [findreslut] = await pool.execute(findQuery)
    if (!findreslut) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }


    // Safely get the count even if findreslut is empty or undefined
    const currentCount = Array.isArray(findreslut) ? findreslut.length : 0;
    const nextNumber = currentCount + 1;

    const paddedNumber = String(nextNumber).padStart(5, '0');
    const semId = `SEM-${paddedNumber}`;

    const semcode = `SEM-${acid}`

    const query = `INSERT INTO semester (sem_id,sem_code,sem_name,ac_id,start,end,status) VALUE(?,?,?,?,?,?,?)`
    const [result] = await pool.execute(query, [semId, semcode, semname, acid, startMonth, endMonth, true])

    if (!result) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }

    return NextResponse.json({ message: "Semester Genrate Succesfully" })
}
export async function GET(request, response) {

    const findQuery = `SELECT * FROM semester `
    const [findreslut] = await pool.execute(findQuery)
    if (!findreslut) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }

    return NextResponse.json({ message: "Semester Get Succesfully", result: findreslut }, { status: 200 })
}