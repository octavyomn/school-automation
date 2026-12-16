"use client"
import React, { useState } from 'react'
import { DatabaseZap, FileChartColumnIncreasing, FileChartLine, NotebookText, PersonHeight, PiggyBank, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
// import All from './features/All'
// import Attendence from './features/Attendence'
// import AddNewStaff from './features/AddNewStaff'
import { Input } from '@/components/ui/input'
import All from './features/All'
import Assignment from './features/Assignment'
import Link from 'next/link'

// import Salary from './features/Salary'

export default function page() {
    const router = useRouter()
    const [active, setActive] = useState(1)
    
    const menu = [
        {
            id: 1,
            label: "All",
            src: "all",
            icon: <PersonHeight />,
        },
        {
            id: 2,
            label: "Assignment",
            src: "assignment",
            icon: <NotebookText />,
        },
        {
            id: 3,
            label: "Attendance",
            src: "attendance",
            icon: <FileChartLine />,
        },
        {
            id: 4,
            label: "Fees",
            src: "fees",
            icon: <PiggyBank />,
        },
        {
            id: 5,
            label: "Record",
            src: "record",
            icon: <DatabaseZap />,
        },
        {
            id: 6,
            label: "Report",
            src: "report",
            icon: <FileChartColumnIncreasing />,
        },



    ]
    const handelActive = (id, src) => {
        setActive(id)
    }
    return (
        <div className='w-full grid gap-4 '>
            <div className='grid gap-4 sticky top-0 bg-white p-4 rounded-2xl'>
                <div className='menu w-full flex justify-start gap-4 '>
                    {menu.map((item, index) => (
                        <Button onClick={() => handelActive(item.id, item.src)} key={index} className={`px-6 cursor-pointer text-normal ${active === item.id ? "" : "bg-secondary hover:bg-primary/50"}`}>{item.icon} {item.label}</Button>
                    ))}
                    <div className="relative w-full">
                        <Input
                            placeholder="Enter Your Query..."
                            className="pl-10"
                        />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    </div>
                    <Button onClick={() => handelActive(10,router.push("/superadmin/student-management/create"))} className={`px-6 cursor-pointer text-normal ${active === 10 ? "" : "bg-secondary hover:bg-primary/50"}`}>Create</Button>

                </div>

            </div>

            <div className='main-content w-full grid p-8  rounded-2xl '>
                {active === 1 && (<All />)}
                {active === 2 && (<Assignment />)}
            </div>
        </div>
    )
}
