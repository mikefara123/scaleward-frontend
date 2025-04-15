import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
} from "@/components/ui";
import { X } from "lucide-react";

function checkHasFilter<TFilter>(
  filters: TFilter,
  columns?: { id: keyof TFilter }[]
) {
  return columns
    ?.map((column) => filters[column.id])
    .reduce((prev, cur) => !!cur || prev, false);
}

function FilterSet<
  TFilter extends Record<string, string | string[] | number | boolean>
>({
  searchableColumns,
  filterableColumns,
  filters,
  setFilters,
}: Readonly<{
  searchableColumns?: {
    id: keyof TFilter;
    title: string;
  }[];
  filterableColumns?: {
    id: keyof TFilter;
    title: string;
    options: {
      label: string;
      value: string;
    }[];
  }[];
  filters: TFilter;
  setFilters: React.Dispatch<React.SetStateAction<TFilter>>;
}>) {
  const isFiltered =
    checkHasFilter(filters, searchableColumns) ||
    checkHasFilter(filters, filterableColumns);

  return (
    <div className="flex flex-col space-y-2 md:flex-row md:items-center md:justify-between md:space-y-0">
      <div className="flex flex-1 items-center space-x-2">
        {searchableColumns?.map((column) => (
          <Input
            key={column.id as string}
            placeholder={`Search ${column.title}...`}
            value={(filters[column.id] as string) ?? ""}
            onChange={(event) =>
              setFilters((prev) => {
                const temp = {
                  ...prev,
                  [column.id]: event.target.value,
                };

                if (temp[column.id] === "") delete temp[column.id];

                return temp;
              })
            }
            className="h-8 w-[150px] lg:w-[250px]"
          />
        ))}

        {filterableColumns?.map((column) => (
          <DropdownMenu key={column.id as string}>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 border-dashed">
                {column.title}
                {/* {filters[column.id].length > 0 ? filters[column.id].length : ""} */}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[200px]">
              <DropdownMenuLabel>Filter by {column.title}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {column.options.map((option) => {
                const filterValues = (filters[column.id] as string[]) || [];

                const isSelected = filterValues.includes(option.value);

                return (
                  <DropdownMenuCheckboxItem
                    key={option.value}
                    checked={isSelected}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setFilters((prev) =>
                          prev[column.id]
                            ? {
                                ...prev,
                                [column.id]: [
                                  ...(prev[column.id] as string[]),
                                  option.value,
                                ],
                              }
                            : {
                                ...prev,
                                [column.id]: [option.value],
                              }
                        );
                      } else {
                        setFilters((prev) => {
                          const filterValues = prev[column.id] as string[];
                          if (filterValues && filterValues.length > 1)
                            return {
                              ...prev,
                              [column.id]: filterValues.filter(
                                (value) => value !== option.value
                              ),
                            };
                          else {
                            const temp = { ...prev };
                            delete temp[column.id];
                            return temp;
                          }
                        });
                      }
                    }}
                  >
                    {option.label}
                  </DropdownMenuCheckboxItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        ))}

        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() =>
              setFilters((prev) => {
                const temp = { ...prev };
                searchableColumns?.forEach((column) => delete temp[column.id]);
                filterableColumns?.forEach((column) => delete temp[column.id]);

                return temp;
              })
            }
            className="h-8 px-2 lg:px-3"
          >
            Reset
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

export default FilterSet;
