import TrainRecordTable from "./TrainRecordTable";
import { changeTrainRecord } from "./TrainRecordSlice";
import { useDispatch } from "react-redux";
import { useAppSelector } from "../hook";

export default function TrainRecordView({ trainName }) {
  const data = useAppSelector((state) => {
    return state.trainRecordStore[trainName].list;
  });

  const dispatch = useDispatch();

  return (
    <TrainRecordTable
      trainRecord={data}
      onChangeData={(list) => {
        dispatch(changeTrainRecord(trainName, list));
      }}
    />
  );
}
