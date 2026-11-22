import {
  ColumnDef,
  columnFilteringFeature,
  createFilteredRowModel,
  filterFn_includesString,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import "./ItemSelector.css";

export type ItemSelectorActions = {
  [K: string]: {
    displayName: string;
    handler: (itemName: string) => void;
  };
};

export function ItemSelector(props: {
  keys: string[];
  onClickItem: (itemName: string) => void;
  itemTypeDisplayName: string;
  actions?: ItemSelectorActions;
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
        <search key={`ItemSearchElement-${headerGroup.id}`}>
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
                key={`ItemSearchInput-${header.id}`}
              />
            );
          })}
        </search>
      ))}
      <ul>
        {tanstackTable.getRowModel().rows.map((row) => (
          <ItemWithAction
            itemName={row.original.str}
            onClickItem={props.onClickItem}
            actions={props.actions}
            key={row.original.str}
          />
        ))}
      </ul>
    </nav>
  );
}

function ItemWithAction(props: {
  itemName: string;
  onClickItem: (itemName: string) => void;
  actions?: ItemSelectorActions;
}) {
  return (
    <li>
      {props.actions != null ? (
        <details>
          <summary>
            <ItemButton
              itemName={props.itemName}
              onClickItem={props.onClickItem}
            />
          </summary>
          <menu>
            {props.actions != null &&
              Object.entries(props.actions).map(([key, action]) => (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => action.handler(props.itemName)}
                  >
                    {action.displayName}
                  </button>
                </li>
              ))}
          </menu>
        </details>
      ) : (
        <ItemButton itemName={props.itemName} onClickItem={props.onClickItem} />
      )}
    </li>
  );
}

function ItemButton(props: {
  itemName: string;
  onClickItem: (itemName: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={(e) => props.onClickItem(e.currentTarget.innerText)}
    >
      {props.itemName}
    </button>
  );
}
