import pool from "@/lib/db/db"
import { NextResponse } from "next/server"

export async function POST(request, response) {
    const { className, classValue, acid, currentSelect, } = await request.json()

    // console.log(categoryId)
    if (!className || !classValue || !acid || !currentSelect) {
        return NextResponse.json({ message: "Please fill The Details" }, { status: 500 })
    }

    const findQuery = `SELECT * FROM class `
    const [findreslut] = await pool.execute(findQuery)
    if (!findreslut) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }


    // Safely get the count even if findreslut is empty or undefined
    const currentCount = Array.isArray(findreslut) ? findreslut.length : 0;
    const nextNumber = currentCount + 1;

    const paddedNumber = String(nextNumber).padStart(5, '0');
    const classId = `CLS-${paddedNumber}`;

    const clsCode = `CLS-${acid}-${paddedNumber}`

    console.log(classId, clsCode)

    const query = `INSERT INTO class (class_id,class_code,class_name,class_value,ac_id,status) VALUE(?,?,?,?,?,?)`
    const [result] = await pool.execute(query, [classId, clsCode, className, classValue, acid, 1])

    if (!result) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }


    const dataValues = currentSelect.map(item => [
        classId,
        item.subject_id,
    ]);


    const savedQuery = `INSERT INTO class_subject (class_id,sub_id) VALUES ? `
    const [saved] = await pool.query(savedQuery, [dataValues])
    if (!saved) {
        return NextResponse.json({ message: "Database Error" }, { status: 500 })
    }

    const classQuery = `SELECT * FROM class`
    const [classReslut] = await pool.execute(classQuery)
    return NextResponse.json({ message: "Semester Genrate Succesfully" ,result:classReslut})
}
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