import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TrainPreset } from "./TrainPresetType";

export type TrainPresetStore = {
  [T: string]: TrainPreset;
};

interface TrainPresetPayload {
  value: TrainPreset;
  trainPresetName: string;
}

const initial: TrainPresetStore = {};

const trainPresetSlice = createSlice({
  name: "trainPreset",
  initialState: initial,
  reducers: {
    loadTrainPresetStore(_state, action) {
      return action.payload;
    },
    changeTrainPreset: {
      reducer(state, action: PayloadAction<TrainPresetPayload>) {
        state[action.payload.trainPresetName] = action.payload.value;
      },
      prepare(
        trainPresetName: string,
        value: TrainPreset,
      ): { payload: TrainPresetPayload } {
        return {
          payload: {
            value: value,
            trainPresetName: trainPresetName,
          },
        };
      },
    },
  },
});

export const { loadTrainPresetStore, changeTrainPreset } =
  trainPresetSlice.actions;

export default trainPresetSlice.reducer;
