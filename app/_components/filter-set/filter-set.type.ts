export type FiltersType = Record<string, string | string[] | number | boolean>;

export type searchableColumn<TFilter> = { id: keyof TFilter; title: string };

export type filterableColumn<TFilter> = {
  id: keyof TFilter;
  title: string;
  options: { label: string; value: string }[];
};

export type FilterSetProps<TFilter extends FiltersType> = Readonly<{
  searchableColumns: searchableColumn<TFilter>[];
  filterableColumns: filterableColumn<TFilter>[];
  filters: TFilter;
  setFilters: React.Dispatch<React.SetStateAction<TFilter>>;
}>;
