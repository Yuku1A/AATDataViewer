import {
  EditableTable,
  EditableTableColumnDef,
} from "../TanstackTable/EditableTable";
import { TrainRecordEntry } from "./TrainRecordTypes";

import "./TrainRecordTable.css";
import {
  getActionType,
  getLocation,
  getRecordedAt,
} from "./TrainRecordRenderUtil";

export default function TrainRecordTableReadOnly(props: {
  trainRecord: TrainRecordEntry[];
}) {
  const data = props.trainRecord;

  const columns: EditableTableColumnDef<TrainRecordEntry>[] = [
    {
      accessorFn: (row) => getRecordedAt(row),
      header: "時間",
      id: "recordedAt",
    },
    {
      accessorFn: (row) => getLocation(row),
      header: "場所の名前",
      id: "cstationname",
    },
    {
      accessorFn: (row) => getActionType(row),
      header: "actionType",
      id: "actiontype",
    },
  ];

  return (
    <div className="TrainRecordTable">
      <EditableTable data={data} columns={columns} />
    </div>
  );
}
