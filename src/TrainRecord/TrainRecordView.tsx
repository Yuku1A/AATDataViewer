import TrainRecordTable from "./TrainRecordTable";
import { changeTrainRecord } from "./TrainRecordSlice";
import { useDispatch } from "react-redux";
import { useAppSelector } from "../hook";

export default function TrainRecordView(props: { trainName: string }) {
  const data = useAppSelector((state) => {
    return state.trainRecordStore[props.trainName].list;
  });

  const dispatch = useDispatch();

  return (
    <TrainRecordTable
      trainRecord={data}
      onChangeData={(list) => {
        dispatch(changeTrainRecord(props.trainName, list));
      }}
    />
  );
}
