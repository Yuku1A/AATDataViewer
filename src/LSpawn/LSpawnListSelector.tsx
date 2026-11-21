import { useMemo, useContext } from "react";
import { CreateWindowContext } from "../CreateWindowContext";
import LSpawnTable from "./LSpawnTable";
import { ItemSelector } from "../TanstackTable/ItemSelector";
import { useAppSelector } from "../hook";

export default function LSpawnListSelector() {
  const lSpawnListStore = useAppSelector((state) => state.lSpawnListStore);

  const createWindow = useContext(CreateWindowContext);
  const createTableWindow = (lSpawnListName: string) => {
    createWindow(
      <LSpawnTable key={lSpawnListName} LSpawnListName={lSpawnListName} />,
      lSpawnListName + " - LSpawn",
      400,
      400,
    );
  };

  const keys = useMemo(() => Object.keys(lSpawnListStore), [lSpawnListStore]);

  return (
    <ItemSelector
      keys={keys}
      onClickItem={createTableWindow}
      itemTypeDisplayName="LSpawnList"
    />
  );
}
