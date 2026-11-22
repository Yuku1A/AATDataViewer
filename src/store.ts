import { configureStore } from "@reduxjs/toolkit";
import trainRecordReducer from "./TrainRecord/TrainRecordSlice";
import lSpawnListReducer from "./LSpawn/LSpawnSlice";
import opTimerReducer from "./OPTimer/OPTimerSlice";
import sessionNameReducer from "./SessionManage/SessionNameSlice";
import PathSlice from "./Path/PathSlice";
import cStationReducer from "./CStation/CStationSlice";
import trainPresetReducer from "./TrainPreset/TrainPresetSlice";

export const store = configureStore({
  reducer: {
    trainRecordStore: trainRecordReducer,
    lSpawnListStore: lSpawnListReducer,
    opTimer: opTimerReducer,
    sessionName: sessionNameReducer,
    pathMutexInfoStore: PathSlice,
    cStationListStore: cStationReducer,
    trainPresetStore: trainPresetReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
