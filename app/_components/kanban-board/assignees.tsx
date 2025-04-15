import { User } from "@/app/_types";
import React from "react";
import { Avatar, AvatarFallback } from "../ui";

function Assignees({ data }: { data?: User[] }) {
  if (data && data.length > 0)
    return (
      <div className="flex items-center -space-x-3.5">
        {data.slice(0, 3).map(
          (item) =>
            item.first_name && (
              <Avatar key={item.id} className="h-8 w-8">
                <AvatarFallback className="h-8 w-8 bg-muted outline-none rounded-full border-2 border-white border-solid">
                  {item.first_name?.[0]?.toUpperCase()}
                  {item.last_name?.[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
            )
        )}
        {data.length > 3 && (
          <Avatar className="h-8 w-8">
            <AvatarFallback className="h-8 w-8 bg-muted outline-none rounded-full border-2 border-white border-solid">
              +{data.length - 3}
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    );
}

export default Assignees;
