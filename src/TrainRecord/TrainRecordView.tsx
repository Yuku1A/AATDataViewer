import TrainRecordTable from "./TrainRecordTable";
import { changeTrainRecord } from "./TrainRecordSlice";
import { useDispatch } from "react-redux";
import { useAppSelector } from "../hook";

export default function TrainRecordView({ trainName }) {
  const data = useAppSelector((state) => {
    return state.trainRecordStore[trainName].list;
  });

  const dispatch = useDispatch();

  const onChangeData = (list) => {
    dispatch(changeTrainRecord(trainName, list));
  };

  return <TrainRecordTable trainRecord={data} onChangeData={onChangeData} />;
}
