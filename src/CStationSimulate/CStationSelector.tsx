import { useMemo, useContext } from "react";
import { CreateWindowContext } from "../CreateWindowContext";
import CStationTable from "./CStationTable";
import { collectCStation } from "./CStationLogic";
import { useAppSelector } from "../hook";
import { ItemSelector } from "../TanstackTable/ItemSelector";

export default function CStationSelector() {
  // keyを作る
  const trainRecordStore = useAppSelector((state) => state.trainRecordStore);

  const keys = useMemo(() => {
    return collectCStation(trainRecordStore);
  }, [trainRecordStore]);

  const createWindow = useContext(CreateWindowContext);
  const createTableWindow = (cStationName: string) => {
    createWindow(
      <CStationTable key={cStationName} CStationName={cStationName} />,
      cStationName + " - CStation",
      400,
      400,
    );
  };

  return (
    <ItemSelector
      keys={keys}
      onClickItem={createTableWindow}
      itemTypeDisplayName="CStation"
    />
  );
}
