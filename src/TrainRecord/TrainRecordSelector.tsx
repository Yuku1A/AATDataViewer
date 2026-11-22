import { useState, useMemo, useContext, useRef } from "react";
import { CreateWindowContext } from "../CreateWindowContext";
import TrainRecordView from "./TrainRecordView";
import { useAppSelector } from "../hook";
import { ItemSelector } from "../TanstackTable/ItemSelector";
import { TrainRecordCopyUI } from "./TrainRecordCopyUI";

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

  const keys = useMemo(() => Object.keys(trainRecordStore), [trainRecordStore]);

  const [copyFrom, setCopyFrom] = useState("");

  const dialogRef = useRef<HTMLDialogElement>(null);

  const openDialog = () => {
    dialogRef.current?.showModal();
  };

  const copyWindow = (copyFrom: string) => {
    setCopyFrom(copyFrom);
    openDialog();
  };

  const closeCopyWindow = () => {
    dialogRef.current?.close();
  };

  return (
    <div>
      <dialog ref={dialogRef} closedby="any">
        <TrainRecordCopyUI
          key={copyFrom}
          copyFrom={copyFrom}
          onCompleted={closeCopyWindow}
        />
      </dialog>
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
    </div>
  );
}
