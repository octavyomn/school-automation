import pool from "@/lib/db/db"
import { NextResponse } from "next/server"

export async function POST(request, response) {
    const { subjectName, acid, categoryId } = await request.json()

    console.log(categoryId)
    if (!subjectName || !acid || !categoryId) {
        return NextResponse.json({ message: "Please fill The Details" }, { status: 500 })
    }

    const findQuery = `SELECT * FROM subject `
    const [findreslut] = await pool.execute(findQuery)
    if (!findreslut) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }


    // Safely get the count even if findreslut is empty or undefined
    const currentCount = Array.isArray(findreslut) ? findreslut.length : 0;
    const nextNumber = currentCount + 1;

    const paddedNumber = String(nextNumber).padStart(5, '0');
    const subId = `SUB-${paddedNumber}`;

    const subCode = `SUB-${acid}-${paddedNumber}`

    const query = `INSERT INTO subject (subject_id,subject_code,sub_category,subject_name,ac_id,status) VALUE(?,?,?,?,?,?)`
    const [result] = await pool.execute(query, [subId, subCode, categoryId, subjectName, acid, true])

    if (!result) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }

    return NextResponse.json({ message: "Semester Genrate Succesfully" })
}
export async function GET(request, response) {

    const query = `
      SELECT 
        s.*,
        c.category_name AS sub_category_name
      FROM subject s
      LEFT JOIN category c ON s.sub_category = c.category_id
    `;
    const [findreslut] = await pool.execute(query)
    if (!findreslut) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }

    return NextResponse.json({ message: "Semester Get Succesfully", result: findreslut }, { status: 200 })

}