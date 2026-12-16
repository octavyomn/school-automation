import pool from "@/lib/db/db"
import { NextResponse } from "next/server"

export async function GET(request, response) {

    // const query = `
    //   SELECT 
    //     s.*,
    //     c.category_name AS sub_category_name
    //   FROM subject s
    //   LEFT JOIN category c ON s.sub_category = c.category_id
    // `;
    const query = `SELECT * FROM class`
    const [findreslut] = await pool.execute(query)
    if (!findreslut) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }

    return NextResponse.json({ message: "Semester Get Succesfully", result: findreslut }, { status: 200 })

}