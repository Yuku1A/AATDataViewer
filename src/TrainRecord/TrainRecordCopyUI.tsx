import { useId, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hook";
import { TrainPreset } from "../TrainPreset/TrainPresetType";
import { changeTrainPreset } from "../TrainPreset/TrainPresetSlice";
import { addTrainRecord } from "./TrainRecordSlice";
import { changeCStationList } from "../CStation/CStationSlice";

export function TrainRecordCopyUI(props: {
  copyFrom: string;
  onCompleted: () => void;
}) {
  const dispatch = useAppDispatch();
  const trainRecordStore = useAppSelector((state) => state.trainRecordStore);
  const trainPresetStore = useAppSelector((state) => state.trainPresetStore);
  const cStationListStore = useAppSelector((state) => state.cStationListStore);
  const trainPreset = trainPresetStore[props.copyFrom];
  const cStationListName = trainPreset?.cstationListName ?? "";
  const cStationList = cStationListStore[cStationListName];

  const [newName, setNewName] = useState(props.copyFrom + "2");
  const [newSavedTrainName, setNewSavedTrainName] = useState(
    trainPreset?.savedTrainName ?? "",
  );
  const [newCStationListName, setNewCStationListName] = useState(
    trainPreset?.cstationListName ?? "",
  );

  const nameInputId = useId();
  const savedTrainNameInputId = useId();
  const cstationListNameInputId = useId();

  const onCopyClicked = () => {
    const newTrainPreset = {
      ...trainPreset,
      trainName: newName,
      savedTrainName: newSavedTrainName,
      cstationListName: newCStationListName,
    } satisfies TrainPreset;

    const newTrainRecord = structuredClone(trainRecordStore[props.copyFrom]);

    dispatch(changeTrainPreset(newName, newTrainPreset));
    dispatch(addTrainRecord(newName, newTrainRecord.list));

    if (newCStationListName !== cStationListName) {
      const newCStationList = structuredClone(cStationList);
      dispatch(changeCStationList(newCStationListName, newCStationList));
    }

    props.onCompleted();
  };

  return (
    <div>
      {trainPreset != null && cStationList != null ? (
        <>
          <h3>TrainRecordとTrainPresetをコピーします</h3>
          <p>
            TrainPresetをコピーし、それとともにTrainRecordもコピーされます
            <br />
            CStationListに違う名前を指定した場合は、CStationListもコピーされます
          </p>
          <section>
            <h4>TrainPreset {props.copyFrom} の内容</h4>
            Name: {trainPreset?.trainName}
            <br />
            SavedTrainName: {trainPreset?.savedTrainName}
            <br />
            CStationListName: {cStationListName}
          </section>
          <section>
            <h4>コピー先のTrainPresetを設定</h4>
            <div>
              <label htmlFor={nameInputId}>Name: </label>
              <input
                type="text"
                id={nameInputId}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor={cstationListNameInputId}>CStationListName:</label>
              <input
                type="text"
                id={cstationListNameInputId}
                value={newCStationListName}
                onChange={(e) => setNewCStationListName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor={savedTrainNameInputId}>SavedTrainName:</label>
              <input
                type="text"
                id={savedTrainNameInputId}
                value={newSavedTrainName}
                onChange={(e) => setNewSavedTrainName(e.target.value)}
              />
            </div>
          </section>
          <button type="button" onClick={onCopyClicked}>
            コピー
          </button>
        </>
      ) : (
        <>
          <h3>データが不足しています</h3>
          <p>
            最新のAdvancedAutoTrainからダンプしたデータを読み込ませてください。
          </p>
        </>
      )}
    </div>
  );
}
