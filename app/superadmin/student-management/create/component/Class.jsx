"use client"
import { Button } from '@/components/ui/button'
import axios from 'axios'
import { CirclePlus, Grid, Shapes } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'
import ClassForm from '../ui/ClassForm'
import { ClassItem } from '../ui/ClassItem'
import { ClassDialog } from '../ui/ClassDialog'

export default function Class() {
  const [active, setActive] = useState(1)
  const menu = [
    {
      id: 1,
      label: "All",
      src: "all",
      icon: <Grid />,
    },
    {
      id: 2,
      label: "Create",
      src: "create",
      icon: <Grid />,
      type: "button"
    },
  ]
  const [open, setOpen] = useState(false)

  const handelActive = (id, src, type) => {
    if (type) {
      setOpen(true)
    } else {
      setActive(id)

    }

  }

  useEffect(() => {
    handelGetClass()
  }, [open])
  const [classDetails, setClassdetails] = useState()
  const handelGetClass = async () => {
    const res = await axios.get("/api/v2/superadmin/student/create/class")
    if (!res.status === 200) {
      return toast.error(res.data.message || "server error")
    }

    setClassdetails(Array.isArray(res.data.result)
      ? res.data.result
      : res.data.result
        ? [res.data.result]
        : []
    )
  }

  return (
    <div className='w-full grid '>
      <div className='menu w-full flex justify-between gap-4 '>
        {menu.map((item, index) => (
          <Button onClick={() => handelActive(item.id, item.src, item.type)} key={index} className={`px-6 cursor-pointer text-normal border-primary ${active === item.id ? "" : "bg-transparent  hover:bg-primary/50"}`}>{item.icon} {item.label}</Button>
        ))}

      </div>
      <div className="grid py-6">
        {active === 1 && (
          <ClassItem classDetails={classDetails} />
        )}
        <ClassDialog setOpen={setOpen} open={open} setClassdetails={setClassdetails} />


      </div>
    </div>
  )
}
