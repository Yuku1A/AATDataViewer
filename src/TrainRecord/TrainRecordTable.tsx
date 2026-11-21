import * as UnitUtil from "../Util/UnitUtil";
import * as LocLookup from "../LocLookup";
import {
  EditableTable,
  EditableTableColumnDef,
} from "../TanstackTable/EditableTable";
import { TrainRecordEntry } from "./TrainRecordTypes";

import "./TrainRecordTable.css";

export default function TrainRecordTable(props: {
  trainRecord: TrainRecordEntry[];
  onChangeData: (data: TrainRecordEntry[]) => void;
}) {
  const data = props.trainRecord;

  const handleTimeEdit = (rowIndex: number, value: string) => {
    // 表示されている数値と実際の数値は異なるので
    // 表示されている数値ベースで差分を計算する
    // 古い表示用の数値
    const oldDisplayValue = UnitUtil.MilliTimeStrToHHmmss(
      data[rowIndex].recordedAt,
    );
    if (!UnitUtil.isStringHHmmss(oldDisplayValue)) {
      // 差分計算じゃなくて値を入力するのみとする
      return;
    }
    const dayjsOldValue = UnitUtil.HHmmssToDuration(oldDisplayValue);

    // 新しい表示用の数値
    const newDisplayValue = value;
    if (!UnitUtil.isStringHHmmss(newDisplayValue)) {
      // ちゃんとしてなかったら元の値を埋めたいが、
      // それができなそうなので他に何もしないとする
      return;
    }
    const dayjsNewValue = UnitUtil.HHmmssToDuration(newDisplayValue);

    // 差分計算
    const dayjsDiffValue = dayjsNewValue.subtract(dayjsOldValue);

    // ここから内部作業
    // 差分をミリ秒で取得
    const diffTimeMillis = dayjsDiffValue.asMilliseconds();

    // 内部データに差分を適用していく
    const list = structuredClone(data);
    for (let i = rowIndex; i < list.length; i++) {
      const record = list[i];
      const intOldRecordedAt = parseInt(record.recordedAt);
      const intNewRecordedAt = intOldRecordedAt + diffTimeMillis;
      record.recordedAt = intNewRecordedAt.toString();
    }

    // 差分適用完了
    props.onChangeData(list);
  };

  const columns: EditableTableColumnDef<TrainRecordEntry>[] = [
    {
      accessorFn: (row) => UnitUtil.MilliTimeStrToHHmmss(row["recordedAt"]),
      header: "時間",
      id: "recordedAt",
      meta: {
        editable: true,
        updateData: handleTimeEdit,
      },
    },
    {
      accessorFn: (row) => {
        const rec = row["trainRecord"];
        return LocLookup.LocLookup(rec["signName"], rec["location"]);
      },
      header: "場所の名前",
      id: "cstationname",
      meta: { editable: false },
    },
    {
      accessorFn: (row) => {
        const rawActType = row["trainRecord"]["actionType"];
        if (rawActType === "cstation_leave" && !row["trainRecord"]["acted"]) {
          return "pass";
        }
        return rawActType;
      },
      header: "actionType",
      id: "actiontype",
      meta: { editable: false },
    },
  ];

  return (
    <div className="TrainRecordTable">
      <EditableTable data={data} columns={columns} />
    </div>
  );
}
