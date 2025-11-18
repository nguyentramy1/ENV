import React from "react";
import Button from "../../Components/Button/Button";
import { apiResponse, nullData } from "../../AxiosConfig/DataType";
import { apiService } from "../../AxiosConfig/apiService";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../Reduxs/Notification/Notification";
import "./DeleteForm.scss";
import { loadingActions } from "../../Reduxs/LoadingSlice";
type Props = {
  onClose: () => void;
  isOpen: boolean;
  dataType?: string; //bảng lương || khác
  id: string;
  refetch?: () => void;
};

const Warning: React.FC<Props> = ({
  onClose,
  isOpen,
  dataType,
  id,
  refetch,
}) => {
  const dispatch = useDispatch(); // Sử dụng useDispatch để gọi action

  const handleOnchange = () => {
    console.log(id);
    if (dataType === "campaign") {
      DeleteCampaign();
    } else if (dataType === "project") {
      deleteProject();
    } else if (dataType === "expense") {
      DeleteExpense();
    } else if (dataType === "report") {
      DeleteReport();
    } else if (dataType === "expensedetail") {
      DeleteExpenseDetail();
    } else if (dataType === "sponsor") {
      DeleteSponsor();
    }
  };

  const deleteProject = async () => {
    try {
      dispatch(loadingActions.setloading(true));
      const response = (await apiService.DeleteProject(
        id
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }
      onClose();
      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess("Delete project successfully !")
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Error:", error);
      // Sử dụng type assertion cho error
      dispatch(noticeActions.setNotification("Delete project failed"));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      dispatch(loadingActions.setloading(false));
      onClose();
    }
  };
  const DeleteCampaign = async () => {
    try {
      dispatch(loadingActions.setloading(true));
      const response = (await apiService.DeleteCampaign(
        id
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }
      onClose();
      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess("Delete campaign successfully !")
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Error:", error);
      // Sử dụng type assertion cho error
      dispatch(noticeActions.setNotification("Delete campaign failed"));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      dispatch(loadingActions.setloading(false));
      onClose();
    }
  };
  const DeleteExpense = async () => {
    try {
      dispatch(loadingActions.setloading(true));
      const response = (await apiService.DeleteExpense(
        id
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }
      onClose();
      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess("Delete expense successfully !")
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Error:", error);
      // Sử dụng type assertion cho error
      dispatch(noticeActions.setNotification("Delete expense failed"));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      dispatch(loadingActions.setloading(false));
      onClose();
    }
  };
  const DeleteExpenseDetail = async () => {
    try {
      dispatch(loadingActions.setloading(true));
      const response = (await apiService.DeleteExpenseDetail(
        id
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }
      onClose();
      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess(
          "Delete expense detail successfully !"
        )
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Error:", error);
      // Sử dụng type assertion cho error
      dispatch(noticeActions.setNotification("Delete expense detail failed"));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      dispatch(loadingActions.setloading(false));
      onClose();
    }
  };
  const DeleteReport = async () => {
    try {
      dispatch(loadingActions.setloading(true));
      const response = (await apiService.DeleteProjectMedia(
        id
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }

      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess(
          "Delete project report successfully !"
        )
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
      if (refetch) {
        console.log("Refetching data...");
        refetch(); // Gọi refetch sau khi xóa thành công
      }
    } catch (error) {
      console.error("Error:", error);
      // Sử dụng type assertion cho error
      dispatch(noticeActions.setNotification("Delete project report failed"));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      dispatch(loadingActions.setloading(false));
      onClose();
    }
  };
  const DeleteSponsor = async () => {
    try {
      dispatch(loadingActions.setloading(true));
      const response = (await apiService.DeleteSponsor(
        id
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }

      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess(
          "Delete project Sponsor successfully !"
        )
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
      if (refetch) {
        console.log("Refetching data...");
        refetch(); // Gọi refetch sau khi xóa thành công
      }
    } catch (error) {
      console.error("Error:", error);
      // Sử dụng type assertion cho error
      dispatch(noticeActions.setNotification("Delete project Sponsor failed"));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      dispatch(loadingActions.setloading(false));
      onClose();
    }
  };

  return (
    <div className="Noti-delete">
      <div className={`overlay ${isOpen ? "open" : "close"}`} onClick={onClose}>
        <div
          className={`modal ${isOpen ? "open" : "close"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <h1>Warning</h1>
          <div className="form-input">
            <h2>
              Are you sure you want to delete this{" "}
              {dataType ? dataType : "this information"}?
            </h2>
          </div>

          <div className="form-btn">
            <Button label="Cancel" onClick={onClose} className="btn-exit" />
            <Button
              label="OK"
              onClick={handleOnchange}
              className="btn-delete"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Warning;
