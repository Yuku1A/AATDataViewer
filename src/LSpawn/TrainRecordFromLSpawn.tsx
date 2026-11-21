import { useMemo } from "react";
import { useAppSelector } from "../hook";
import { simulateTrainFromLSpawn } from "./LSpawnLogic";
import TrainRecordTableReadOnly from "../TrainRecord/TrainRecordTableReadOnly";

export default function TrainRecordFromLSpawn(props: {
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

  return <TrainRecordTableReadOnly trainRecord={data} />;
}
