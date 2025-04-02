import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Profile } from "../../AxiosConfig/DataType";
interface CurrentProject {
  id: string;
  name: string;
  OwnerID: string;
  ExpenseId: string;
  ExpenseProjectId: string;
  ExpenseTitle: string;
}

const initialState: CurrentProject = {
  id: "",
  name: "",
  OwnerID: "",
  ExpenseId: "",
  ExpenseProjectId: "",
  ExpenseTitle: "",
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

    setExpenseId: (state, action: PayloadAction<string>) => {
      state.ExpenseId = action.payload;
    },
    setExpenseTitle: (state, action: PayloadAction<string>) => {
      state.ExpenseTitle = action.payload;
    },
    setExpenseProjectId: (state, action: PayloadAction<string>) => {
      state.ExpenseProjectId = action.payload;
    },
  },
});

export const CurrentProjectInforActions = CurrentProjectInforSlice.actions;
export const CurrentProjectInforReducer = CurrentProjectInforSlice.reducer;
