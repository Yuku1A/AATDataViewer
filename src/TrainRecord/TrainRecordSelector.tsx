import { MantineProvider } from "@mantine/core";
import { useState, useMemo, useContext } from "react";
import { CreateWindowContext } from "../CreateWindowContext";
import { useDisclosure } from "@mantine/hooks";
import CopyGUI from "../Util/CopyGUI";
import { useDispatch } from "react-redux";
import { addTrainRecord } from "./TrainRecordSlice";
import TrainRecordView from "./TrainRecordView";
import { useAppSelector } from "../hook";

import { ItemSelector } from "../TanstackTable/ItemSelector";

export default function TrainRecordSelector() {
  const trainRecordStore = useAppSelector((state) => state.trainRecordStore);

  const createWindow = useContext(CreateWindowContext);
  const createTableWindow = (trainName: string) => {
    createWindow(
      <TrainRecordView key={trainName} trainName={trainName} />,
      trainName + " - TrainRecord",
      400,
      400,
    );
  };

  const dispatch = useDispatch();

  const copyItem = (copyFrom: string, copyTo: string) => {
    const copyData = structuredClone(trainRecordStore[copyFrom]);
    dispatch(addTrainRecord(copyTo, copyData.list));
  };

  const keys = useMemo(() => Object.keys(trainRecordStore), [trainRecordStore]);

  const [opened, { open, close }] = useDisclosure(false);
  const [copyFrom, setCopyFrom] = useState("");

  const copyWindow = (copyFrom: string) => {
    setCopyFrom(copyFrom);
    open();
  };

  return (
    <MantineProvider>
      <CopyGUI
        opened={opened}
        onClose={close}
        onCopy={copyItem}
        copyFrom={copyFrom}
        key={copyFrom}
      />
      <ItemSelector
        keys={keys}
        onClickItem={createTableWindow}
        itemTypeDisplayName="TrainRecord"
        actions={{
          copy: {
            displayName: "Copy",
            handler: copyWindow,
          },
        }}
      />
    </MantineProvider>
  );
}
