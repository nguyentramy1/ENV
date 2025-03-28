import React, { useEffect, useState } from "react";
import Button from "../../../../Components/Button/Button";
import { apiResponse, nullData } from "../../../../AxiosConfig/DataType";
import { apiService } from "../../../../AxiosConfig/apiService";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import "./Form.scss";
import { optionType } from "../../../../Components/FieldDropDown/DropDownField";
import { fakeCampaigns, fixedStatusAdmin } from "../../FixData";
import useOneProjectData from "../data/DataProject";
import ImageBg from "../../../../Assets/Image/Image-Bg.svg";
import FormReason from "./FormReason";
import Input from "../../../../Components/Input/Input";
type Props = {
  onClose: () => void;
  isOpen: boolean;
  idProject: string;
};

const FormApproveMember: React.FC<Props> = ({ onClose, isOpen, idProject }) => {
  const [reason, setReason] = useState("");
  const [isReject, setIsReject] = useState(false);

  const ClosedModal = () => {
    onClose();
  };

  const handleSaveReason = (reasonValue: string) => {
    setReason(reasonValue); // Lưu reason để sử dụng ở trang khác
    console.log("Reason saved:", reasonValue);
  };

  const handleOnchange = () => {
    console.log("Approve");
  };
  const handleReject = () => {
    if (reason != "") {
      console.log("đây là reason :", reason);
      ClosedModal();
    } else if (reason === "") {
      setIsReject(true);
    }
  };
  return (
    <div className="Noti">
      <div
        className={`overlay ${isOpen ? "open" : "close"}`}
        onClick={ClosedModal}
      >
        <div
          className={`modal ${isOpen ? "open" : "close"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <h1>Confirm approval</h1>
          <div className="form-container"></div>
          <div className="form-btn">
            <Button
              label="Reject"
              onClick={handleReject}
              className="btn-exit"
            />
            <Button
              label="Approve"
              onClick={handleOnchange}
              className="btn-delete"
            />
          </div>
        </div>
      </div>
      <FormReason
        isOpen={isReject}
        onClose={() => setIsReject(false)}
        onSave={handleSaveReason}
      />
    </div>
  );
};

export default FormApproveMember;
