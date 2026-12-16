import { BadgeCheckIcon, ChevronRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item"
import { ClassDialog } from "./ClassDialog"

export function ClassItem({ classDetails }) {
    return (
        <div className="flex w-full  flex-col gap-2">
            {classDetails?.map((item, index) => (
                <Item variant="outline" key={index}>
                    <ItemContent>
                        <ItemTitle>{item.class_value} <p>({item.class_name})</p></ItemTitle>
                        <ItemDescription className={"text-[12px]"}>
                            {item.class_id} - {item.class_code}
                        </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                        <ClassDialog/>
                    </ItemActions>
                </Item>
            ))}

        </div>
    )
}
