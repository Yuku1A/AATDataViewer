import {
  EditableTable,
  EditableTableColumnDef,
} from "../TanstackTable/EditableTable";
import { TrainRecordDisplayData, TrainRecordEntry } from "./TrainRecordTypes";

import "./TrainRecordTable.css";
import {
  getActionType,
  getLocation,
  getRecordedAt,
} from "./TrainRecordRenderUtil";

export default function TrainRecordTable(props: {
  trainRecord: TrainRecordDisplayData[];
  onEditCStationStopTime: (
    cStationListIndex: number,
    delaySeconds: string,
    trainRecord: TrainRecordEntry[],
  ) => void;
}) {
  const data = props.trainRecord;

  const handleDelayEdit = (rowIndex: number, value: string) => {
    const row = data[rowIndex];
    const cStationInfo = row.cStationInfo;
    if (cStationInfo == null || !/^\d+$/.test(value)) return;

    const oldDelaySeconds = Number(cStationInfo.delay);
    const newDelaySeconds = Number(value);
    if (
      !Number.isSafeInteger(oldDelaySeconds) ||
      !Number.isSafeInteger(newDelaySeconds)
    ) {
      return;
    }

    const diffTimeMillis = (newDelaySeconds - oldDelaySeconds) * 1000;
    if (!Number.isSafeInteger(diffTimeMillis)) return;

    const trainRecord = data.map((record, index) => {
      // これCopilotが生成したけどたしかにそうだわっていう感じのアレ
      const recordedAt =
        index < rowIndex
          ? Number(record.recordedAt)
          : Number(record.recordedAt) + diffTimeMillis;
      return {
        recordedAt: recordedAt.toString(),
        trainRecord: record.trainRecord,
      };
    });

    if (
      trainRecord.some(
        (record) => !Number.isSafeInteger(Number(record.recordedAt)),
      )
    ) {
      return;
    }

    props.onEditCStationStopTime(
      cStationInfo.index,
      newDelaySeconds.toString(),
      trainRecord,
    );
  };

  const isCStationInfoAvailable = data.some((row) => !!row.cStationInfo);

  const columns: EditableTableColumnDef<TrainRecordDisplayData>[] = [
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

  if (isCStationInfoAvailable) {
    columns.push({
      accessorFn: (row) => row.cStationInfo?.delay || "",
      header: "delay",
      id: "delay",
      meta: {
        editable: true,
        updateData: handleDelayEdit,
      },
    });
  }

  return (
    <div className="TrainRecordTable">
      <EditableTable data={data} columns={columns} />
    </div>
  );
}
