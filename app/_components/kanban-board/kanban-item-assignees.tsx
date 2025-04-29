import { User } from "@types";
import React from "react";
import { Avatar, AvatarFallback } from "@components/ui";

function KanbannItemAssignees({ data }: { data?: User[] }) {
  if (data && data.length > 0)
    return (
      <div className="flex items-center -space-x-3.5">
        {data.slice(0, 3).map(
          (item) =>
            item.first_name && (
              <Avatar key={item.id} className="size-8">
                <AvatarFallback className="size-8 border-2 border-white border-solid">
                  {item.first_name?.[0]?.toUpperCase()}
                  {item.last_name?.[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
            )
        )}
        {data.length > 3 && (
          <Avatar className="size-8">
            <AvatarFallback className="size-8 border-2 border-white border-solid">
              +{data.length - 3}
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    );
}

export default KanbannItemAssignees;
