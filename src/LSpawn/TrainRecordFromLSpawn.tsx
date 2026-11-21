import TrainRecordTable from "../TrainRecord/TrainRecordTable";
import { useMemo } from "react";
import { useAppSelector } from "../hook";
import { simulateTrainFromLSpawn } from "./LSpawnLogic";

export default function TrainRecordView(props: {
  trainName: string;
  spawnTime: string;
  interval: string;
}) {
  const originalData = useAppSelector((state) => {
    return state.trainRecordStore[props.trainName].list;
  });

  const data = useMemo(() => {
    return simulateTrainFromLSpawn(
      originalData,
      props.spawnTime,
      props.interval,
    );
  }, [originalData, props.spawnTime, props.interval]);

  const onChangeData = () => {};

  return <TrainRecordTable trainRecord={data} onChangeData={onChangeData} />;
}
