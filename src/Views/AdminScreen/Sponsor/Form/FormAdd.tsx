import React, { useState } from "react";
import Button from "../../../../Components/Button/Button";
import {
  apiResponse,
  nullData,
  Option,
} from "../../../../AxiosConfig/DataType";
import { apiService } from "../../../../AxiosConfig/apiService";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import "./Form.scss";
import Input from "../../../../Components/Input/Input";
import DropDownField, {
  optionType,
} from "../../../../Components/FieldDropDown/DropDownField";
import { fixedStatusXCampaign } from "../../FixData";
import { useAppSelector } from "../../../../store";
import { Select } from "antd";
import { OptionType } from "dayjs";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  refetch: () => void;
};

const FormAddExpense: React.FC<Props> = ({ onClose, isOpen, refetch }) => {
  const ProjectOption = useAppSelector(
    (state) => state.ProjectStore.ProjectOption
  );

  const [Total, setTotal] = useState<number | null>(null);
  const [SelectedProject, setSelectedProject] = useState<Option | null>(null);

  const setTotalText = (e: string) => {
    const regex = /^[0-9]*$/; // Chỉ cho phép nhập số (0-9)
    if (regex.test(e)) {
      setTotal(e === "" ? null : Number(e));
    }
  };
  const dispatch = useDispatch(); // Sử dụng useDispatch để gọi action

  const handleOnchange = () => {
    AddExpense();
    console.log("addExpensedta ", data);
  };
  const ClosedModal = () => {
    setTotal(null); // Reset total
    setSelectedProject(null); // Reset selectedProjectId
    onClose();
  };

  const data = {
    total: Total || 0,
    projectId:
      SelectedProject != null || SelectedProject != undefined
        ? SelectedProject.toString()
        : "",
  };

  const AddExpense = async () => {
    setTokenHeader(sessionStorage.getItem("token"));

    try {
      console.log("addExpensedta ", data);
      const response = (await apiService.addExpense(
        data
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }

      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess("Add Expense successfully")
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Erorr message:", error);
      let message = "Có lỗi xảy ra!";
      if (error && typeof error === "object" && "message" in error) {
        message = (error as Error).message;
      }
      dispatch(noticeActions.setNotification(message));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      refetch();
      ClosedModal();
    }
  };

  return (
    <div className="Add-Expense">
      <div
        className={`overlay ${isOpen ? "open" : "close"}`}
        onClick={ClosedModal}
      >
        <div
          className={`modal ${isOpen ? "open" : "close"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <h1>Add Expense</h1>
          <div className="form-container">
            <div className="form-input">
              <div className="input-colum">
                <div className="item-input">
                  <h2>
                    Project<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Select
                    value={SelectedProject}
                    style={{ width: "300px" }}
                    onChange={setSelectedProject}
                    options={ProjectOption}
                  />
                </div>
                <div className="item-input">
                  <h2>
                    Total<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={setTotalText}
                    placeHolder=""
                    value={Total !== null ? Total.toString() : ""}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-btn">
            <Button label="Cancel" onClick={ClosedModal} className="btn-exit" />
            <Button
              label="Add"
              onClick={handleOnchange}
              className="btn-delete"
              dis={!SelectedProject || !Total}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormAddExpense;
