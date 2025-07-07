import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
} from "@components/ui";
import { useDebounce } from "@hooks/use-debounce";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { FilterSetProps, FiltersType } from "./filter-set.type";

function checkHasFilter<TFilter>(
  filters: TFilter,
  columns?: { id: keyof TFilter }[]
) {
  return columns
    ?.map((column) => filters[column.id])
    .reduce((prev, cur) => !!cur || prev, false);
}

function FilterSet<TFilter extends FiltersType>({
  searchableColumns,
  filterableColumns,
  filters,
  setFilters,
}: FilterSetProps<TFilter>) {
  const [searchableTerms, setSearchableTerms] = useState(
    searchableColumns?.map((item) => ({
      id: item.id,
      value: filters[item.id] as string,
    }))
  );

  const debouncedSearchableTerms = useDebounce(searchableTerms, 500);

  useEffect(() => {
    if (debouncedSearchableTerms) {
      const searchableDebouncedvalues: Record<string, string> = {};
      debouncedSearchableTerms.forEach((item) => {
        searchableDebouncedvalues[item.id as string] = item.value as string;
      });

      setFilters((prev) => {
        const temp = { ...prev, ...searchableDebouncedvalues };

        searchableColumns?.forEach(
          (column) => temp[column.id] === "" && delete temp[column.id]
        );

        return temp;
      });
    }
  }, [debouncedSearchableTerms, setFilters]);

  const isFiltered =
    checkHasFilter(filters, searchableColumns) ||
    checkHasFilter(filters, filterableColumns);

  return (
    <div className="flex-1 flex flex-col gap-2 sm:items-center sm:space-x-2 sm:flex-row">
      {searchableColumns?.map((column, index) => (
        <Input
          key={column.id as string}
          placeholder={`Search ${column.title}...`}
          value={(searchableTerms?.[index]?.value as string) ?? ""}
          onChange={(event) =>
            setSearchableTerms((prev) =>
              prev?.map((item) =>
                item.id === column.id
                  ? { ...item, value: event.target.value }
                  : item
              )
            )
          }
          className="h-8 w-full sm:w-[150px] lg:w-[250px]"
        />
      ))}

      <div className="flex flex-wrap gap-2">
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
                                offset: 0,
                              }
                            : {
                                ...prev,
                                [column.id]: [option.value],
                                offset: 0,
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
                              offset: 0,
                            };
                          else {
                            const temp = { ...prev, offset: 0 };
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
            onClick={() => {
              setFilters((prev) => {
                const temp = { ...prev };
                searchableColumns?.forEach((column) => delete temp[column.id]);
                filterableColumns?.forEach((column) => delete temp[column.id]);

                return temp;
              });
              setSearchableTerms(
                searchableColumns?.map((item) => ({ id: item.id, value: "" }))
              );
            }}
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
