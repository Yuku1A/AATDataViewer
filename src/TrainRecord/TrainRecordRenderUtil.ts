import { formatLocationString } from "../Util/LocationUtil";
import { MilliTimeStrToHHmmss } from "../Util/UnitUtil";
import { TrainRecordEntry } from "./TrainRecordTypes";

export function getRecordedAt(trainRecord: TrainRecordEntry) {
  return MilliTimeStrToHHmmss(trainRecord.recordedAt);
}

export function getLocation(trainRecord: TrainRecordEntry) {
  return formatLocationString(
    trainRecord.trainRecord.signName,
    trainRecord.trainRecord.location,
  );
}

export function getActionType(trainRecord: TrainRecordEntry) {
  const rawActType = trainRecord.trainRecord.actionType;
  if (rawActType === "cstation_leave" && !trainRecord.trainRecord.acted) {
    return "pass";
  }
  return rawActType;
}
