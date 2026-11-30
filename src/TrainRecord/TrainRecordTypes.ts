import { BukkitLocation } from "../Types/PaperTypes";

export type TrainRecordActionType =
  "spawn" | "cstation_leave" | "cstation_enter";

export type TrainRecordInfo = {
  actionType: TrainRecordActionType;
  acted: boolean;
  signName: string | null;
  location: BukkitLocation;
};

export type TrainRecordEntry = {
  /** stringでdumpされるのでstringで保持 */
  recordedAt: string;
  trainRecord: TrainRecordInfo;
};

export type TrainRecordCStationInfo = {
  delay: string;
  index: number;
};

export type TrainRecordDisplayData = TrainRecordEntry & {
  cStationInfo?: TrainRecordCStationInfo | null;
};
