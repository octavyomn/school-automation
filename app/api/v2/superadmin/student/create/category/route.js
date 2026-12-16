import pool from "@/lib/db/db"
import { NextResponse } from "next/server"

export async function POST(request, response) {
    const { categoryName, acid } = await request.json()

    if (!categoryName || !acid) {
        return NextResponse.json({ message: "Please fill The Details" }, { status: 500 })
    }

    const findQuery = `SELECT * FROM category `
    const [findreslut] = await pool.execute(findQuery)
    if (!findreslut) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }


    // Safely get the count even if findreslut is empty or undefined
    const currentCount = Array.isArray(findreslut) ? findreslut.length : 0;
    const nextNumber = currentCount + 1;

    const paddedNumber = String(nextNumber).padStart(5, '0');
    const catId = `CAT-${paddedNumber}`;

    const catcode = `CAT-${acid}-${paddedNumber}`

    const query = `INSERT INTO category (category_id,category_code,category_name,ac_id,status) VALUE(?,?,?,?,?)`
    const [result] = await pool.execute(query, [catId, catcode, categoryName, acid, true])

    if (!result) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }
    console.log(result)

    return NextResponse.json({ message: "Semester Genrate Succesfully" })
}
export async function GET(request, response) {

    const findQuery = `SELECT * FROM category `
    const [findreslut] = await pool.execute(findQuery)
    if (!findreslut) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }

    return NextResponse.json({ message: "Semester Get Succesfully", result: findreslut }, { status: 200 })
}