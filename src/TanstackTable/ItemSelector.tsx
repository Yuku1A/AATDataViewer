import {
  ColumnDef,
  columnFilteringFeature,
  createFilteredRowModel,
  filterFn_includesString,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import "./ItemSelector.css";

export function ItemSelector(props: {
  keys: string[];
  onClickItem: (itemName: string) => void;
  itemTypeDisplayName: string;
}) {
  type StringWrapper = { str: string };

  const proceedKeys = props.keys.map((key) => {
    return { str: key } satisfies StringWrapper;
  });

  const tanstackFeatures = tableFeatures({
    columnFilteringFeature,
    filteredRowModel: createFilteredRowModel(),
    filterFns: {
      filterFn_includesString,
    },
  });

  const tanstackColumns: Array<
    ColumnDef<typeof tanstackFeatures, StringWrapper>
  > = [
    {
      accessorKey: "str",
      filterFn: "filterFn_includesString",
    },
  ];

  const tanstackTable = useTable({
    key: "ItemSelector",
    features: tanstackFeatures,
    columns: tanstackColumns,
    data: proceedKeys,
  });

  return (
    <nav className="ItemSelector">
      {tanstackTable.getHeaderGroups().map((headerGroup) => (
        <search key="ItemSearchElement">
          {headerGroup.headers.map((header) => {
            const filterValue = header.column.getFilterValue();
            const filterStr =
              typeof filterValue === "string" ? filterValue : "";
            return (
              <input
                type="text"
                value={filterStr}
                placeholder={`${props.itemTypeDisplayName}を検索...`}
                onChange={(event) =>
                  header.column.setFilterValue(event.target.value)
                }
                key="ItemSearchInput"
              />
            );
          })}
        </search>
      ))}
      <ul>
        {tanstackTable.getRowModel().rows.map((row) => (
          <li key={row.original.str}>
            <button
              type="button"
              onClick={(e) => props.onClickItem(e.currentTarget.innerText)}
            >
              {row.original.str}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
