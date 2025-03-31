import React, { useEffect, useState } from "react";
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
import { useAppSelector } from "../../../../store";
import { Select, InputNumber } from "antd";
import useOneExpenseData from "../data/DataExpense";
import { loadingActions } from "../../../../Reduxs/LoadingSlice";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  id: string;
};

const FormUpdateExpense: React.FC<Props> = ({ onClose, isOpen, id }) => {
  const ProjectOption = useAppSelector(
    (state) => state.ProjectStore.ProjectOption
  );
  const [Total, setTotal] = useState<number | null>(null);
  const [SelectedProject, setSelectedProject] = useState<Option | null>(null);
  const { ExpenseData, loading } = useOneExpenseData(id); // Destructuring loading
  const dispatch = useDispatch();

  const handleOnchange = () => {
    UpdateExpense();
    console.log("update expense data ", data);
  };

  const ClosedModal = () => {
    setTotal(null);
    setSelectedProject(null);
    onClose();
  };

  const data = {
    projectId: SelectedProject?.value || "",
  };

  useEffect(() => {
    if (isOpen && ExpenseData && !loading) {
      const foundProject =
        ProjectOption.find(
          (c) =>
            c.value?.toLowerCase().trim() ===
            ExpenseData?.projectId?.toLowerCase().trim()
        ) || null;
      setSelectedProject(foundProject);
      setTotal(ExpenseData?.total || null);
    }
  }, [isOpen, ExpenseData, loading, ProjectOption]);

  const UpdateExpense = async () => {
    setTokenHeader(sessionStorage.getItem("token"));

    try {
      dispatch(loadingActions.setloading(true));
      console.log("UpdateExpenseData ", data);
      const response = (await apiService.editExpense(
        id,
        data
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }

      dispatch(
        noticeActions.setNotificationSuccess("Update Expense successfully")
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Error message:", error);
      let message = "Có lỗi xảy ra!";
      if (error && typeof error === "object" && "message" in error) {
        message = (error as Error).message;
      }
      dispatch(noticeActions.setNotification(message));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      dispatch(loadingActions.setloading(false));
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
          <h1>Update Expense</h1>
          <div className="form-container">
            <div className="form-input">
              <div className="input-colum">
                <div className="item-input">
                  <h2>
                    Project<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Select
                    value={SelectedProject?.value || null}
                    style={{ width: "300px" }}
                    onChange={(value) => {
                      const selected =
                        ProjectOption.find((opt) => opt.value === value) ||
                        null;
                      setSelectedProject(selected);
                    }}
                    options={ProjectOption}
                    placeholder="Select a project"
                    disabled={loading}
                  />
                </div>
                <div className="item-input">
                  <h2>
                    Total<span style={{ color: "red" }}>*</span>
                  </h2>
                  <InputNumber
                    value={Total}
                    onChange={(value) => setTotal(value as number | null)}
                    style={{ width: "200px" }}
                    formatter={(value) =>
                      `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " đ"
                    }
                    parser={
                      (displayValue) =>
                        displayValue
                          ? Number(displayValue.replace(/[^\d]/g, ""))
                          : 0 // Trả về 0 thay vì null
                    }
                    placeholder="Enter total amount"
                    disabled={loading}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-btn">
            <Button label="Cancel" onClick={ClosedModal} className="btn-exit" />
            <Button
              label="Update"
              onClick={handleOnchange}
              className="btn-delete"
              dis={!SelectedProject || Total === null || loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormUpdateExpense;
