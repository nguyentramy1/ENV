import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Option {
  value: string;
  label: string;
  active?: boolean;
}

interface DropDataState {
  ProjectOption: Option[];
}

const initialState: DropDataState = {
  ProjectOption: [],
};

export const ProjectSlice = createSlice({
  name: "ProjectOption",
  initialState,
  reducers: {
    setProjectOption: (state, action: PayloadAction<Option[]>) => {
      state.ProjectOption = action.payload; // Lưu mảng các tùy chọn phòng ban
    },
  },
});

export const ProjectAction = ProjectSlice.actions;
export const ProjectReducer = ProjectSlice.reducer;
