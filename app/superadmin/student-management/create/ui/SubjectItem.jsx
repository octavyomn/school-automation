import { BadgeCheckIcon, ChevronRightIcon, Plus, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item"

export function SubjectItem({ subject, handelSelect, currentSelect }) {

    return (
        <div className="flex w-full  flex-col gap-1">
            {subject?.map((item, index) => {
                const isSelected = currentSelect.some((itema) => itema.subject_id === item.subject_id)
                console.log("hi" + isSelected)
                return (<Item variant="outline" key={index}>
                    <ItemContent>
                        <ItemTitle>{item.subject_name}</ItemTitle>
                        <ItemDescription>
                            <div className="f bg-secondary-foreground w-fit p-1 px-4 text-[8px] text-white rounded-full">
                                {item.sub_category_name}
                            </div>
                        </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                        {isSelected ? (

                            <Button onClick={(e) => handelSelect(item.subject_id)} variant="outline" size="sm" className={`cursor-pointer`}>
                                <X />
                                Cancel
                            </Button>
                        ) : (
                            <Button onClick={(e) => handelSelect(item.subject_id)} variant="outline" size="sm" className={`bg-primary hover:bg-primary/70  cursor-pointer`}>
                                <Plus />
                                Addd
                            </Button>
                        )}

                    </ItemActions>
                </Item>
                )
            })}

        </div>
    )
}
