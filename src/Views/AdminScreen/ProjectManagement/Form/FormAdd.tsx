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
import { fixedStatusAdmin, fakeCampaigns } from "../../FixData";
import { useAppSelector } from "../../../../store";
import ImageBg from "../../../../Assets/Image/Image-Bg.svg";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  refetch: () => void;
};

const FormAdd: React.FC<Props> = ({ onClose, isOpen, refetch }) => {
  const [Title, setTexTitle] = useState("");
  const [Owner, setTexOwner] = useState("");
  const [address, setTexAddress] = useState("");
  const [duration, setTexDuration] = useState("");
  const [SelectedCampaign, setSelectedCampaign] = useState<optionType | null>(
    null
  );
  const [limitedMember, setLimittedMember] = useState<number | null>(null);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [SelectedStatus, setSelectedStatus] = useState<optionType | null>(null);
  const [description, setTexDescription] = useState("");
  const setTitle = (e: string) => {
    setTexTitle(e);
  };

  const setAddress = (e: string) => {
    setTexAddress(e);
  };
  const setDuration = (e: string) => {
    setTexDuration(e);
  };
  const setLimitted = (e: string) => {
    const regex = /^[0-9]*$/; // Chỉ cho phép nhập số (0-9)
    if (regex.test(e)) {
      setLimittedMember(e === "" ? null : Number(e));
    }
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
  const campaignOption = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );
  const IDUser = useAppSelector((state) => state.ProfileStore.userId);

  const handleOnchange = () => {
    Addproject();
  };
  const ClosedModal = () => {
    console.log("role trong add", role);
    setSelectedStatus(null);
    setSelectedCampaign(null);
    setTitle("");
    setStartDate(null);
    setEndDate(null);
    setLimittedMember(null);
    setDescription("");
    setDuration("");
    setAddress("");
    onClose();
    setTexOwner("");
  };
  const statusValue = SelectedStatus?.value
    ? Number(SelectedStatus.value)
    : null;
  const data = {
    title: Title.trim(),
    logo: Title.trim(),
    description: description.trim(),
    owner: Owner,
    campaignTitle: SelectedCampaign?.label || "",
    duration: duration.trim(),
    startDate: startDate || "",
    endDate: endDate || "",
    address: address.trim(),
    limitedMember: limitedMember || 0,
    member: 0,
    status: statusValue || 0,
    userId: IDUser,
    campaignId: SelectedCampaign?.value.toString() || "",
  };

  const Addproject = async () => {
    setTokenHeader(sessionStorage.getItem("token"));

    try {
      console.log("addprojectdta ", data);
      const response = (await apiService.addproject(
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

  /// Image
  const [image, setImage] = useState<string>(ImageBg);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setImage(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    document.getElementById("fileInput")?.click();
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
          <h1>Add project</h1>
          <div className="form-container">
            <div className="infor-project">
              <div className="project-logo">
                <img
                  src={ImageBg}
                  alt="Project Logo"
                  className="logo-image"
                  onClick={handleClick}
                />
                <input
                  type="file"
                  id="fileInput"
                  style={{ display: "none" }}
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </div>
              <div className="item">
                ID: <span>-</span>
              </div>
              <div className="item">
                User ID: <span>-</span>
              </div>
              <div className="item">
                Member: <span>-</span>
              </div>
            </div>
            <div className="form-input">
              <div className="input-colum">
                <div className="input-long">
                  <div className="item-input">
                    <h2>
                      Title<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setTexTitle}
                      placeHolder=""
                      value={Title}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Address<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setAddress}
                      placeHolder=""
                      value={address}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Duration<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setDuration}
                      placeHolder=""
                      value={duration}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Campaign<span style={{ color: "red" }}>*</span>
                    </h2>
                    <DropDownField
                      options={campaignOption}
                      onChange={setSelectedCampaign}
                      selected={SelectedCampaign?.label}
                      placeHolder={"Choose campaign"}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Owner<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setTexOwner}
                      placeHolder=""
                      value={Owner}
                    />
                  </div>
                </div>

                <div className="input-short">
                  <div className="item-input">
                    <h2>
                      Status<span style={{ color: "red" }}>*</span>
                    </h2>
                    <DropDownField
                      options={fixedStatusAdmin}
                      onChange={setSelectedStatus}
                      selected={
                        role !== "admin" ? "Pending" : SelectedStatus?.label
                      }
                      placeHolder={"Status"}
                      disable={role != "admin"}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Limited member<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setLimitted}
                      placeHolder=""
                      value={
                        limitedMember !== null ? limitedMember.toString() : ""
                      }
                    />
                  </div>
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
                </div>
              </div>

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
                !Owner.trim() ||
                !address.trim() ||
                !duration.trim() ||
                !SelectedCampaign ||
                !SelectedStatus ||
                !startDate ||
                !endDate ||
                !limitedMember
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormAdd;
