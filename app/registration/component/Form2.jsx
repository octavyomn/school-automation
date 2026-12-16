"use client"
import React, { useEffect, useState } from 'react'
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { format } from "date-fns"
import { ChevronDownIcon, ChevronRight, Eraser, Globe, WifiPen } from "lucide-react"

import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import axios from 'axios'
import { apiToast } from '@/app/superadmin/mainComponent/apiToast'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { ClassTable } from './ClassTable'
import { toast } from 'sonner'


export default function Form2({ next }) {

    const [classes, setClass] = useState()
    const [subjectData,setSubjectData] = useState()


    const menu =[
        "Subject Code","Subject Name","SubjectType"
    ]
    // const classes = [
    //     { class_id: "SC-1-2026-2027", label: "1", value: "1" },
    //     { class_id: "SC-2-2026-2027", label: "2", value: "2" },
    //     { class_id: "SC-3-2026-2027", label: "3", value: "3" },
    //     { class_id: "SC-4-2026-2027", label: "4", value: "4" },
    //     { class_id: "SC-5-2026-2027", label: "5", value: "5" },
    //     { class_id: "SC-6-2026-2027", label: "6", value: "6" },
    //     { class_id: "SC-7-2026-2027", label: "7", value: "7" },
    //     { class_id: "SC-8-2026-2027", label: "8", value: "8" },
    //     { class_id: "SC-9-2026-2027", label: "9", value: "9" },
    //     { class_id: "SC-10-2026-2027", label: "10", value: "10" },
    //     { class_id: "SC-11-2026-2027", label: "11", value: "11" },
    //     { class_id: "SC-12-2026-2027", label: "12", value: "12" },

    // ]
    useEffect(() => {
        handelApiCallClass()
        // console.log(subjectData)
    }, [])

    const handelApiCallClass = async () => {
        const res = await axios.get("/api/v1/registration/class")
        if (!res) {
            toast.error("Server error")
        }
        setClass(res.data.result)
    }
    const handelApiCallgetSubjectbyClass = async (classId) => {
        const res = await apiToast(axios.get("/api/v1/registration/class-by-subject?classId=" + classId),
            {
                loading: "Added Subject...",
                success: "Subject Added successfully!",
                error: "Failed to Add Subject try again.",
            }
        )
        console.log("hii"+res.result)
        setSubjectData(res.result)
    }


    return (
        <div className="w-full  p-6 bg-white rounded-2xl ">
            <form>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>Select Your Class</FieldLegend>
                        <FieldDescription>
                            !Information Subject already decided What tech so It's no Changable Or Subject Automaticly Appear  
                        </FieldDescription>
                        <div className="grid">
                            <FieldGroup className={"gap-2 "}>
                                <Field className={"grid grid-col-1"}>
                                    <div className="grid w-full">
                                        <FieldLabel htmlFor="checkout-7j9-card-name-43j" className={"w-full"}>
                                            Class <span className='text-red-500'>*</span>
                                        </FieldLabel>
                                        <Select
                                            onValueChange={handelApiCallgetSubjectbyClass}
                                        >
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="1,12" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    {classes?.map((item) => (
                                                        <SelectItem key={item.class_id} value={item.class_id}>
                                                            {item.class_value}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </Field>
                                <Field className={"grid  grid-cols-1 items-center py-4"}>
                                    <ClassTable subjectData={subjectData} menu={menu} />
                                </Field>
                            </FieldGroup>
                        </div>

                    </FieldSet>

                    <FieldSeparator />
                    <Field orientation="horizontal" className={"py-6"}>
                        <div className='w-full fixed py-4 bottom-0 flex justify-center gap-4'>
                            <Button onClick={() => next()} className={"text-normal cursor-pointer p-6 text-lg rounded-full"}><ChevronRight /> Next</Button>
                            <Button variant="outline" type="button" className={"cursor-pointer p-6 text-lg rounded-full"}>
                                <Eraser />
                                Back
                            </Button>
                        </div>

                    </Field>
                </FieldGroup>
            </form>
        </div>
    )
}
