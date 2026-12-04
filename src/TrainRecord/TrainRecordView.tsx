import TrainRecordTable from "./TrainRecordTable";
import { changeTrainRecord } from "./TrainRecordSlice";
import { changeCStationList } from "../CStation/CStationSlice";
import { useDispatch } from "react-redux";
import { useAppSelector } from "../hook";
import { prepareTrainRecordToDisplay } from "./TrainRecordProcess";

export default function TrainRecordView(props: { trainName: string }) {
  const rawData = useAppSelector((state) => {
    return state.trainRecordStore[props.trainName].list;
  });

  const trainPresetStore = useAppSelector((state) => {
    return state.trainPresetStore;
  });

  const cStationListStore = useAppSelector((state) => {
    return state.cStationListStore;
  });

  const cStationListName = trainPresetStore[props.trainName]?.cstationListName;
  const cStationList =
    cStationListName == null ? undefined : cStationListStore[cStationListName];

  console.log("trainpreset", trainPresetStore);
  console.log("cStationList", cStationListStore);

  const data = prepareTrainRecordToDisplay(
    props.trainName,
    rawData,
    trainPresetStore,
    cStationListStore,
  );

  const dispatch = useDispatch();

  return (
    <div className="TrainRecordView">
      {cStationListName != null && (
        <div>使用されるCStationList: {cStationListName}</div>
      )}
      <TrainRecordTable
        trainRecord={data}
        onEditCStationStopTime={(cStationListIndex, delaySeconds, list) => {
          if (cStationListName == null || cStationList == null) return;

          const station = cStationList[cStationListIndex];
          if (station == null) return;

          const updatedCStationList = cStationList.map((item, index) => {
            if (index !== cStationListIndex) return item;
            const signText = [...item.SignText];
            signText[1] = delaySeconds;
            return { ...item, SignText: signText };
          });

          dispatch(changeCStationList(cStationListName, updatedCStationList));
          dispatch(changeTrainRecord(props.trainName, list));
        }}
      />
    </div>
    
  );
}
