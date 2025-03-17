import React, { useEffect, useState } from "react";
import Button from "../../Components/Button/Button";
import { apiResponse, nullData } from "../../AxiosConfig/DataType";
import { apiService } from "../../AxiosConfig/apiService";
import { setTokenHeader } from "../../AxiosConfig/axiosConfig";
import { useDispatch, useSelector } from "react-redux";
import { noticeActions } from "../../Reduxs/Notification/Notification";
import "./DeleteForm.scss";
type Props = {
  onClose: () => void;
  isOpen: boolean;
  dataType?: string; //bảng lương || khác
  id: string;
};

const Warning: React.FC<Props> = ({ onClose, isOpen, dataType, id }) => {
  const dispatch = useDispatch(); // Sử dụng useDispatch để gọi action

  const handleOnchange = () => {
    console.log(id);
    if (dataType === "campaign") {
      DeleteCampaign();
    } else if (dataType === "project") {
      deleteProject();
    }

    onClose();
  };

  const deleteProject = async () => {
    setTokenHeader(sessionStorage.getItem("token"));
    try {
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
      dispatch(noticeActions.setNotification("Fail"));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
    }
  };
  const DeleteCampaign = async () => {
    setTokenHeader(sessionStorage.getItem("token"));
    try {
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
      dispatch(noticeActions.setNotification("Fail"));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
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
