import { useContext, useState } from "react";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import * as UnitUtil from "../Util/UnitUtil";
import { Button, MantineProvider, Space, Text, TextInput } from "@mantine/core";
import { useDispatch } from "react-redux";
import { changeLSpawnList } from "./LSpawnSlice";
import "./LSpawnTable.css";
import { useDisclosure } from "@mantine/hooks";
import { Modal } from "@mantine/core";
import { IconTrashX, IconExternalLink } from "@tabler/icons-react";
import { CreateWindowContext } from "../CreateWindowContext";
import TrainRecordFromLSpawn from "./TrainRecordFromLSpawn";
import { useAppSelector } from "../hook";
import {
  EditableTable,
  EditableTableColumnDef,
} from "../TanstackTable/EditableTable";
import { LSpawn } from "./LSpawnType";

dayjs.extend(duration);

export default function LSpawnTable(props: { LSpawnListName: string }) {
  const dispatch = useDispatch();

  const data = useAppSelector((state) => {
    return state.lSpawnListStore[props.LSpawnListName].list;
  });
  const opTimer = useAppSelector((state) => state.opTimer);

  const onChangeList = (value: LSpawn[]) => {
    value.sort((a, b) => {
      const aTimeMillis = parseInt(a.scheduleTime);
      const bTimeMillis = parseInt(b.scheduleTime);

      return aTimeMillis - bTimeMillis;
    });
    dispatch(changeLSpawnList(props.LSpawnListName, value));
  };

  const removeLSpawn = (index: number) => {
    const list = structuredClone(data);
    list.splice(index, 1);
    onChangeList(list);
  };

  const createWindow = useContext(CreateWindowContext);

  const openTrainRecord = (lSpawn: LSpawn) => {
    const rowData = lSpawn;
    console.log(rowData);
    createWindow(
      <TrainRecordFromLSpawn
        trainName={rowData.spawnTrainName}
        spawnTime={rowData.scheduleTime}
        interval={opTimer.Interval}
      />,
      rowData.spawnTrainName +
        " - " +
        UnitUtil.MilliTimeStrToHHmmss(rowData.scheduleTime) +
        " - TrainRecord",
      400,
      400,
    );
  };

  const [opened, { open, close }] = useDisclosure(false);
  const [modalKey, setModalKey] = useState("");
  const addModal = () => {
    setModalKey(Math.random().toString());
    open();
  };

  const addLSpawn = (scheduleTimeStr: string, name: string) => {
    const scheduleTimeDuration = UnitUtil.HHmmssToDuration(scheduleTimeStr);
    const scheduleTime = scheduleTimeDuration.asMilliseconds();
    const list = structuredClone(data);
    list.push({
      scheduleTime: scheduleTime.toString(),
      spawnTrainName: name,
    });
    onChangeList(list);
    close();
  };

  const onEditScheduleTime = (rowIndex: number, value: string) => {
    const newScheduleTimeStrHHmmss = value;
    // チェック
    if (!UnitUtil.isStringHHmmss(newScheduleTimeStrHHmmss)) return;

    // ミリ秒に変換
    const dayjsNewValue = UnitUtil.HHmmssToDuration(newScheduleTimeStrHHmmss);
    const newScheduleTimeNumberMillis = dayjsNewValue.asMilliseconds();

    // Intervalをはみ出してないかチェック
    const intervalNumberMillis = parseInt(opTimer["Interval"]);
    if (newScheduleTimeNumberMillis >= intervalNumberMillis) return;

    // 正常だったらうまいこと登録
    const list = structuredClone(data);
    const oldLSpawn = list[rowIndex];
    const newData = {
      scheduleTime: newScheduleTimeNumberMillis.toString(),
      spawnTrainName: oldLSpawn.spawnTrainName,
    };
    list[rowIndex] = newData;

    // 完了
    onChangeList(list);
  };

  const onEditSpawnTrainName = (rowIndex: number, value: string) => {
    const list = structuredClone(data);
    const oldLSpawn = list[rowIndex];
    const newData = {
      scheduleTime: oldLSpawn.scheduleTime,
      spawnTrainName: value,
    };
    list[rowIndex] = newData;
    onChangeList(list);
  };

  const tanstackColumnDefs: EditableTableColumnDef<LSpawn>[] = [
    {
      id: "action",
      cell: (props) => (
        <menu className="LSpawnActionButtons">
          <li>
            <button
              onClick={() => {
                removeLSpawn(props.row.index);
              }}
            >
              <IconTrashX />
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                openTrainRecord(props.row.original);
              }}
            >
              <IconExternalLink />
            </button>
          </li>
        </menu>
      ),
    },
    {
      accessorFn: (row) => {
        return UnitUtil.MilliTimeStrToHHmmss(row.scheduleTime);
      },
      id: "scheduleTime",
      header: "時間",
      meta: {
        editable: true,
        updateData: (rowIndex, value) => {
          onEditScheduleTime(rowIndex, value);
        },
      },
    },
    {
      accessorKey: "spawnTrainName",
      header: "列車の名前",
      meta: {
        editable: true,
        updateData: (rowIndex, value) => {
          onEditSpawnTrainName(rowIndex, value);
        },
      },
    },
  ];

  return (
    <MantineProvider>
      <LSpawnAddModal
        opened={opened}
        onClose={close}
        key={modalKey}
        onAdd={addLSpawn}
        intervalMillisStr={opTimer.Interval}
      />
      <div className="lspnTop">
        <Text className="lspnTopText">
          {"OPTimer Interval: " +
            UnitUtil.MilliTimeStrToHHmmss(opTimer["Interval"])}
        </Text>
        <Button
          className="lspnAddButton"
          size="compact-md"
          onClick={() => addModal()}
        >
          Add
        </Button>
      </div>

      <div className="LSpawnTable">
        <EditableTable data={data} columns={tanstackColumnDefs} />
      </div>
    </MantineProvider>
  );
}

function LSpawnAddModal(props: {
  opened: boolean;
  onClose: () => void;
  onAdd: (scheduleTimeStr: string, spawnTrainName: string) => void;
  intervalMillisStr: string;
}) {
  const intervalMillis = parseInt(props.intervalMillisStr);

  const [timeValue, setTimeValue] = useState("");
  const [timeError, setTimeError] = useState(true);
  const isValidTime = (value: string) => {
    if (UnitUtil.isStringHHmmss(value)) {
      const timeDuration = UnitUtil.HHmmssToDuration(value);
      const timeMillis = timeDuration.asMilliseconds();
      if (timeMillis <= intervalMillis) return true;
      return false;
    } else {
      return false;
    }
  };

  const inputTimeValue = (value: string) => {
    if (isValidTime(value)) setTimeError(false);
    else setTimeError(true);

    setTimeValue(value);
  };

  const [nameValue, setNameValue] = useState("");

  const onAddButton = () => {
    if (!timeError) {
      props.onAdd(timeValue, nameValue);
    }
  };

  return (
    <Modal
      opened={props.opened}
      onClose={props.onClose}
      centered
      withCloseButton={false}
    >
      <TextInput
        label="スポーンする時間"
        value={timeValue}
        onChange={(e) => inputTimeValue(e.currentTarget.value)}
        error={timeError}
      />
      <TextInput
        label="列車の名前"
        value={nameValue}
        onChange={(e) => setNameValue(e.currentTarget.value)}
      />
      <Space h="md" />
      <Button onClick={() => onAddButton()}>Add</Button>
    </Modal>
  );
}
