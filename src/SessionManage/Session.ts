import { CStationListStore } from "../CStation/CStationSlice";
import { LSpawnListStore } from "../LSpawn/LSpawnSlice";
import { OPTimer } from "../OPTimer/OPTimerTypes";
import { PathMutexInfoStore } from "../Path/PathSlice";
import { TrainPresetStore } from "../TrainPreset/TrainPresetSlice";
import { TrainRecordStore } from "../TrainRecord/TrainRecordSlice";

export type Session = {
  sessionName: string;
  trainRecord: TrainRecordStore;
  opTimer: OPTimer;
  lSpawnList: LSpawnListStore;
  pathMutexInfoStore?: PathMutexInfoStore | null;
  cStationListStore?: CStationListStore | null;
  trainPresetStore?: TrainPresetStore | null;
};

export function isSession(value: unknown): value is Session {
  const value2 = value as Record<keyof Session, unknown>;
  if (typeof value2.sessionName !== "string") return false;
  if (typeof value2.lSpawnList !== "object") return false;
  if (typeof value2.opTimer !== "object") return false;
  if (typeof value2.trainRecord !== "object") return false;
  if (
    typeof value2.pathMutexInfoStore !== "object" &&
    value2.pathMutexInfoStore != null
  )
    return false;
  if (
    typeof value2.cStationListStore !== "object" &&
    value2.cStationListStore != null
  )
    return false;
  if (
    typeof value2.trainPresetStore !== "object" &&
    value2.trainPresetStore != null
  )
    return false;
  return true;
}
