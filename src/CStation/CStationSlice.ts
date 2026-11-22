import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CStationInfo } from "./CStationTypes";

export type CStationListStore = {
  [T: string]: CStationInfo[];
};

interface CStationPayload {
  value: CStationInfo[];
  cStationListName: string;
}

const initial: CStationListStore = {};

const cStationSlice = createSlice({
  name: "cStation",
  initialState: initial,
  reducers: {
    loadCStationListStore(_state, action) {
      return action.payload;
    },
    changeCStationList: {
      reducer(state, action: PayloadAction<CStationPayload>) {
        state[action.payload.cStationListName] = action.payload.value;
      },
      prepare(
        cStationListName: string,
        value: CStationInfo[],
      ): { payload: CStationPayload } {
        return {
          payload: {
            value: value,
            cStationListName: cStationListName,
          },
        };
      },
    },
  },
});

export const { loadCStationListStore, changeCStationList } =
  cStationSlice.actions;

export default cStationSlice.reducer;
