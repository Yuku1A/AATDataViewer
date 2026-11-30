import { CStationListStore } from "../CStation/CStationSlice";
import { TrainPresetStore } from "../TrainPreset/TrainPresetSlice";
import { TrainRecordDisplayData, TrainRecordEntry } from "./TrainRecordTypes";

export function prepareTrainRecordToDisplay(
  trainName: string,
  trainRecordList: TrainRecordEntry[],
  trainPresetStore: TrainPresetStore,
  cStationListStore: CStationListStore,
): TrainRecordDisplayData[] {
  const trainPreset = trainPresetStore[trainName];
  console.log("trainPreset", trainPreset);
  if (trainPreset == null) return trainRecordList;
  const cStationListName = trainPreset.cstationListName;
  console.log("cStationListName", cStationListName);
  if (cStationListName == null) return trainRecordList;
  const cStationList = cStationListStore[cStationListName];

  console.log("cStationList", cStationList);
  if (cStationList == null) return trainRecordList;

  let cStationListIndex = 0;
  return trainRecordList.map((trainRecordEntry) => {
    if (cStationListIndex >= cStationList.length) return trainRecordEntry;
    if (!trainRecordEntry.trainRecord.acted) return trainRecordEntry;

    // 完全にactedかつCStationListの有効範囲内
    if (trainRecordEntry.trainRecord.actionType !== "cstation_leave")
      return trainRecordEntry;

    // leaveにだけCStationの情報を添付する

    const cStationInfo = cStationList[cStationListIndex];

    if (trainRecordEntry.trainRecord.signName !== cStationInfo.Name) {
      // ここは本来来てはならない場所
      // とりあえずエラーが発生したことはわかるようにする
      return {
        ...trainRecordEntry,
        cStationInfo: {
          index: cStationListIndex,
          delay: "ERROR",
        },
      };
    }

    // leaveかつactedで同じ名前なのでここでデータを添付する
    const cStationDelay = cStationInfo.SignText[1];

    // バグ回避
    const cStationIndex = cStationListIndex;

    cStationListIndex++;
    return {
      ...trainRecordEntry,
      cStationInfo: {
        index: cStationIndex,
        delay: cStationDelay,
      },
    };
  });
}
