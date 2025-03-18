import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Option {
  value: string;
  label: string;
  active?: boolean;
}

interface DropDataState {
  CampaignOption: Option[];
}

const initialState: DropDataState = {
  CampaignOption: [],
};

export const CampaignSlice = createSlice({
  name: "CampaignOption",
  initialState,
  reducers: {
    setCampaignOption: (state, action: PayloadAction<Option[]>) => {
      state.CampaignOption = action.payload; // Lưu mảng các tùy chọn phòng ban
    },
  },
});

export const CampaignAction = CampaignSlice.actions;
export const CampaignReducer = CampaignSlice.reducer;
