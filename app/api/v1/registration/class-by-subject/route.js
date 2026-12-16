import pool from "@/lib/db/db"
import { NextResponse } from "next/server"

export async function GET(request, response) {
    const searchParams = request.nextUrl.searchParams;

    const classId = searchParams.get("classId");
    if (!classId) {
        return NextRespoclassIdnse.json({ message: "Give right Details" }, { status: 500 })

    }
    // const query = `
    //   SELECT 
    //     s.*,
    //     c.category_name AS sub_category_name
    //   FROM subject s
    //   LEFT JOIN category c ON s.sub_category = c.category_id
    // `;
    const query = `
    SELECT
        s.*,
        c.category_name
    FROM class_subject AS cs
    INNER JOIN subject AS s
        ON cs.sub_id = s.subject_id
    LEFT JOIN category AS c
        ON s.sub_category = c.category_id
    WHERE cs.class_id = ?
`;
    // const query = `SELECT * FROM class`
    const [findreslut] = await pool.execute(query, [classId])
    console.log(findreslut)
    if (!findreslut) {
        return NextRespoclassIdnse.json({ message: "Database Error" }, { status: 500 })
    }

    return NextResponse.json({ message: "Subject Get Succesfully", result: findreslut }, { status: 200 })

}