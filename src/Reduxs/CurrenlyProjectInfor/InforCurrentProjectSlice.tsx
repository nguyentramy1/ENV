import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Profile } from "../../AxiosConfig/DataType";
interface CurrentProject {
  id: string;
  name: string;
  OwnerID: string;
}

const initialState: CurrentProject = {
  id: "",
  name: "",
  OwnerID: "",
};

const CurrentProjectInforSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setId: (state, action: PayloadAction<string>) => {
      state.id = action.payload;
    },
    setName: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
    setOwner: (state, action: PayloadAction<string>) => {
      state.OwnerID = action.payload;
    },
  },
});

export const CurrentProjectInforActions = CurrentProjectInforSlice.actions;
export const CurrentProjectInforReducer = CurrentProjectInforSlice.reducer;
