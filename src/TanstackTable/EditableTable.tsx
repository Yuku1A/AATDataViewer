import {
  Cell,
  ColumnDef,
  flexRender,
  metaHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { useState } from "react";

import "./EditableTable.css";

interface EditableColumnMeta {
  editable: boolean;
  updateData?: (rowIndex: number, value: string) => void;
}

export const editableTableFeatures = tableFeatures({
  columnMeta: metaHelper<EditableColumnMeta>(),
});

export type EditableTableColumnDef<TData extends Record<string, unknown>> =
  ColumnDef<typeof editableTableFeatures, TData>;

export function EditableTable<TData extends Record<string, unknown>>(props: {
  data: TData[];
  columns: EditableTableColumnDef<TData>[];
}) {
  const table = useTable({
    key: "EditableTable",
    data: props.data,
    columns: props.columns,
    features: editableTableFeatures,
  });

  return (
    <table className="EditableTable">
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id} className={header.column.id}>
                <table.FlexRender header={header} />
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getAllCells().map((cell) => (
              <td key={cell.id} className={cell.column.id}>
                {cell.column.columnDef.meta?.editable ? (
                  <EditableCell cell={cell} />
                ) : (
                  <table.FlexRender cell={cell} />
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function EditableCell<TData extends Record<string, unknown>>(props: {
  cell: Cell<typeof editableTableFeatures, TData>;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(props.cell.getValue<string>());

  return (
    <span className="EditableCell">
      {isEditing ? (
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              props.cell.column.columnDef.meta?.updateData?.(
                props.cell.row.index,
                inputValue,
              );
              setIsEditing(false);
            } else if (e.key === "Escape") {
              setIsEditing(false);
            }
          }}
          onBlur={() => setIsEditing(false)}
          className="EditableCell__input"
        />
      ) : (
        <span onClick={() => setIsEditing(true)}>
          {flexRender(
            props.cell.column.columnDef.cell,
            props.cell.getContext(),
          )}
        </span>
      )}
    </span>
  );
}
