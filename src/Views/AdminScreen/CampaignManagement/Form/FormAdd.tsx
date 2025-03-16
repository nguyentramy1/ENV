import React, { useState } from "react";
import Button from "../../../../Components/Button/Button";
import { apiResponse, nullData } from "../../../../AxiosConfig/DataType";
import { apiService } from "../../../../AxiosConfig/apiService";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import "./Form.scss";
import Input from "../../../../Components/Input/Input";
import DropDownField, {
  optionType,
} from "../../../../Components/FieldDropDown/DropDownField";
import {
  fixedStatusAdmin,
  fakeCampaigns,
  fixedStatusXCampaign,
} from "../../FixData";
import { useAppSelector } from "../../../../store";
import ImageBg from "../../../../Assets/Image/Image-Bg.svg";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  refetch: () => void;
};

const FormAddCampaign: React.FC<Props> = ({ onClose, isOpen, refetch }) => {
  const [Title, setTexTitle] = useState("");
  const [MainOwner, setTexMainOwner] = useState("");
  const [contactNumber, setTexcontactNumber] = useState("");

  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [SelectedStatus, setSelectedStatus] = useState<optionType | null>(null);
  const [description, setTexDescription] = useState("");
  const setTitle = (e: string) => {
    setTexTitle(e);
  };
  const setMainOwner = (e: string) => {
    setTexMainOwner(e);
  };
  const setcontactNumber = (e: string) => {
    setTexcontactNumber(e);
  };

  const setDescription = (e: string) => {
    setTexDescription(e);
  };

  const setStartdate = (e: string) => {
    // Kiểm tra tính hợp lệ của ngày
    const date = new Date(e);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ");
      return; // Ngày không hợp lệ, không cập nhật state
    }

    // Nếu ngày hợp lệ, cập nhật state
    setStartDate(e);
  };
  const setEnddate = (e: string) => {
    // Kiểm tra tính hợp lệ của ngày
    const date = new Date(e);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ");
      return; // Ngày không hợp lệ, không cập nhật state
    }

    // Nếu ngày hợp lệ, cập nhật state
    setEndDate(e);
  };
  const dispatch = useDispatch(); // Sử dụng useDispatch để gọi action

  const handleOnchange = () => {
    Addproject();
  };
  const ClosedModal = () => {
    console.log("role trong add", role);
    setSelectedStatus(null);

    setTitle("");
    setStartDate(null);
    setEndDate(null);
    setDescription("");
    setcontactNumber("");
    setMainOwner("");
    onClose();
  };
  const statusValue = SelectedStatus?.value
    ? Number(SelectedStatus.value)
    : null;
  const data = {
    title: Title.trim(),
    description: description.trim(),
    mainOwner: MainOwner.trim(),
    contactNumber: contactNumber.trim(),
    projectAmount: 0,
    startDate: startDate || "",
    endDate: endDate || "",
    status: statusValue || 0,
  };

  const Addproject = async () => {
    setTokenHeader(sessionStorage.getItem("token"));

    try {
      console.log("addprojectdta ", data);
      const response = (await apiService.addCampaign(
        data
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }

      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess("Add project successfully")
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
  const role = useAppSelector((state) => state.authStore.role)
    .toLocaleLowerCase()
    .trim();

  return (
    <div className="Add-Campaign">
      <div
        className={`overlay ${isOpen ? "open" : "close"}`}
        onClick={ClosedModal}
      >
        <div
          className={`modal ${isOpen ? "open" : "close"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <h1>Add Campaign</h1>
          <div className="form-container">
            <div className="form-input">
              <div className="input-colum">
                <div className="item-input">
                  <h2>
                    Title<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input onChange={setTexTitle} placeHolder="" value={Title} />
                </div>
                <div className="item-input">
                  <h2>
                    Main Owner<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={setMainOwner}
                    placeHolder=""
                    value={MainOwner}
                  />
                </div>
                <div className="item-input">
                  <h2>
                    Contact Number<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={setcontactNumber}
                    placeHolder=""
                    value={contactNumber}
                  />
                </div>
                <div className="row-wrap">
                  <div className="item-input">
                    <h2>
                      Start date<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setStartdate}
                      placeHolder=""
                      value={startDate ? startDate : ""}
                      type="date"
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      End date<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setEnddate}
                      placeHolder=""
                      value={endDate ? endDate : ""}
                      type="date"
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Status<span style={{ color: "red" }}>*</span>
                    </h2>
                    <DropDownField
                      options={fixedStatusXCampaign}
                      onChange={setSelectedStatus}
                      selected={
                        role !== "admin" ? "Pending" : SelectedStatus?.label
                      }
                      placeHolder={"Status"}
                      disable={role != "admin"}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="infor-project">
              <div className="item">
                ID: <span>-</span>
              </div>
              <div className="item">
                Project amount: <span>-</span>
              </div>
            </div>
            <div className="form-input">
              <div className="item-input-description">
                <div className="description">
                  <h2>Description</h2>
                  <Input
                    as="textarea"
                    onChange={setDescription}
                    placeHolder=""
                    value={description}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-btn">
            <Button label="Thoát" onClick={ClosedModal} className="btn-exit" />
            <Button
              label="Add"
              onClick={handleOnchange}
              className="btn-delete"
              dis={
                !Title.trim() ||
                !MainOwner.trim() ||
                !contactNumber.trim() ||
                !SelectedStatus ||
                !startDate ||
                !endDate
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormAddCampaign;
