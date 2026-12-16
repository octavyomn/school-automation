
import React, { useEffect, useState } from 'react'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Tablelist } from '../ui/Tablelist'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import axios from 'axios'
import { toast } from 'sonner'
import { SubjectItem } from './SubjectItem'

export default function ClassForm({setOpen}) {


    const [classDate, setCLass] = useState()
    const [refresh, setRefresh] = useState(false);
    const [academic, setAcademic] = useState([])


    useEffect(() => {
        handelAcademic()
        handelGetSubject()
    }, [refresh])

    const handelAcademic = async () => {
        const res = await axios.get("/api/v2/superadmin/academic")
        if (!res === 200) {
            return toast.error("Server Errror")
        }
        // const data =  JSON.stringify(res.data.result)
        return setAcademic(Array.isArray(res.data.result)
            ? res.data.result
            : res.data.result
                ? [res.data.result]
                : [])
    }


    const [className, setClassName] = useState()
    const [classValue, setClassValue] = useState()
    const [subject, setSubject] = useState()
    const [acid, setAcid] = useState()


    const handelApiCallClass = async () => {
        if(!className || !classValue || !acid || !currentSelect){
            return toast.error("please field field")
        }
        const res = await axios.post("/api/v2/superadmin/student/create/class", {
            className, classValue, acid, currentSelect,
        })
        if (!res.status === 200) {
            return toast.error(res.data.message || "Server error")
        }

        setRefresh(prev => !prev);
        setOpen(false)
        // setSemData((prv) => [...prv, newData])
        toast.success(res.data.message || "Semester Genrete Succesfull")
    }


    const handelGetSubject = async () => {
        const res = await axios.get("/api/v2/superadmin/student/create/subject")
        if (!res.status === 200) {
            return toast.error(res.data.message || "server error")
        }

        setSubject(Array.isArray(res.data.result)
            ? res.data.result
            : res.data.result
                ? [res.data.result]
                : []
        )
    }


    const [currentSelect, setCurrentSelect] = useState([])

    const handelSelect = (id) => {
        if (!id) {
            return toast.error("Please Try again");
        }


        setCurrentSelect((prev) => {
            const exists = prev.some(
                (item) => String(item.subject_id) === String(id)
            );
            if (exists) {
                return prev.filter(
                    (item) => String(item.subject_id) !== String(id)
                );
            }

            return [...prev, { subject_id: id }];
        });
    };

    useEffect(() => {
        console.log(currentSelect)
    }, [currentSelect])
    return (
        <div className='grid lg:grid-cols-2 gap-6 '>
            <form className='grid gap-4'>
                <FieldGroup>
                    <FieldLabel>Create Class</FieldLabel>
                    <Field>
                        <FieldLabel>Class Name</FieldLabel>
                        <Input
                            value={className}
                            onValueChange={setClassName}
                            placeholder="One,Two,Three......"
                        />
                    </Field>
                    <Field>
                        <FieldLabel>Class Value</FieldLabel>
                        <Input
                            value={classValue}
                            onValueChange={setClassValue}
                            placeholder="1,2,3,4,5,6,......."
                        />
                    </Field>
                    <div className="grid">
                        <Field>
                            <FieldLabel>Select Academic Year</FieldLabel>
                            <Select value={acid}
                                onValueChange={setAcid}>
                                <SelectTrigger id="checkout-exp-month-ts6"
                                    className={"bg-white"}
                                >
                                    <SelectValue placeholder="Select Academic" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {academic?.map((item) => (
                                            <SelectItem key={item.academic_id} value={item.academic_id}>
                                                {item.academic_name}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                    </div>
                </FieldGroup>
                <div className='w-full '>
                    <Button className={"cursor-pointer"} onClick={(e) => handelApiCallClass()}>Submit</Button>
                </div>
            </form>
            <div className="div w-full">
                <Field className={"mb-4"}>
                    <FieldLabel>Select Subject's</FieldLabel>
                </Field>
                <SubjectItem subject={subject} handelSelect={handelSelect} currentSelect={currentSelect} />
            </div>
        </div>
    )
}
