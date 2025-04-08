import React, { useState } from "react";
import Button from "../../../../Components/Button/Button";
import { apiResponse, nullData } from "../../../../AxiosConfig/DataType";
import { apiService } from "../../../../AxiosConfig/apiService";
import { Upload } from "antd";
import { UploadChangeParam } from "antd/es/upload/interface";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import "./Form.scss";
import Input from "../../../../Components/Input/Input";
import DropDownField, {
  optionType,
} from "../../../../Components/FieldDropDown/DropDownField";
import { fixedStatusAdmin } from "../../FixData";
import { useAppSelector } from "../../../../store";
import ImageBg from "../../../../Assets/Image/add-image.png";
import useDataCampaignOption from "../../CampaignManagement/Data/useDataCampaignOption";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  refetch: () => void;
};

const FormAdd: React.FC<Props> = ({ onClose, isOpen, refetch }) => {
  useDataCampaignOption();
  const fullname = useAppSelector((state) => state.ProfileStore.fullname);
  const [Title, setTexTitle] = useState("");
  const [Owner, setTexOwner] = useState(fullname);
  const [Address, setTexAddress] = useState("");
  const [Duration, setTexDuration] = useState("");
  const [SelectedCampaign, setSelectedCampaign] = useState<optionType | null>(
    null
  );
  const [LimitedMember, setLimittedMember] = useState<number | null>(null);
  const [StartDate, setStartDate] = useState<string | null>(null);
  const [EndDate, setEndDate] = useState<string | null>(null);
  const [Logo, setLogo] = useState<File | null>(null);
  const [GroupLink, setGrouplink] = useState("");
  const [SelectedStatus, setSelectedStatus] = useState<optionType | null>(null);
  const [Description, setTexDescription] = useState("");
  const [previewImage, setPreviewImage] = useState<string>(ImageBg);
  const [loading, setLoading] = useState(false);

  // Thêm state cho thông báo lỗi
  const [startDateError, setStartDateError] = useState<string | null>(null);
  const [endDateError, setEndDateError] = useState<string | null>(null);

  const setTitle = (e: string) => setTexTitle(e);
  const setAddress = (e: string) => setTexAddress(e);
  const setDuration = (e: string) => setTexDuration(e);
  const setGrouplinkTex = (e: string) => setGrouplink(e);
  const setLimitted = (e: string) => {
    const regex = /^[0-9]*$/;
    if (regex.test(e)) {
      setLimittedMember(e === "" ? null : Number(e));
    }
  };
  const setDescription = (e: string) => setTexDescription(e);

  // Cập nhật hàm setStartdate
  const setStartdate = (e: string) => {
    const date = new Date(e);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ");
      return;
    }

    if (EndDate && new Date(e) > new Date(EndDate)) {
      setStartDateError("Start date cannot be after end date");
      setStartDate(null);
    } else {
      setStartDateError(null);
      setStartDate(e);
      // Kiểm tra lại EndDate nếu đã có giá trị
      if (EndDate && new Date(EndDate) < new Date(e)) {
        setEndDateError("End date cannot be before start date");
        setEndDate(null);
      }
    }
  };

  // Cập nhật hàm setEnddate
  const setEnddate = (e: string) => {
    const date = new Date(e);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ");
      return;
    }

    if (StartDate && new Date(e) < new Date(StartDate)) {
      setEndDateError("End date cannot be before start date");
      setEndDate(null);
    } else {
      setEndDateError(null);
      setEndDate(e);
    }
  };

  const dispatch = useDispatch();
  const campaignOption = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );
  const IDUser = useAppSelector((state) => state.ProfileStore.userId);

  // Xử lý upload file
  const handleImageChange = (info: UploadChangeParam) => {
    const file = info.fileList[0]?.originFileObj;
    console.log("onChange triggered:", info);
    console.log("Selected file:", file);
    if (file) {
      setLogo(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setPreviewImage(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOnchange = () => {
    Addproject();
  };

  const ClosedModal = () => {
    setSelectedStatus(null);
    setSelectedCampaign(null);
    setTexTitle("");
    setStartDate(null);
    setEndDate(null);
    setLimittedMember(null);
    setTexDescription("");
    setTexDuration("");
    setTexAddress("");
    setTexOwner("");
    setLogo(null);
    setGrouplink("");
    setPreviewImage(ImageBg);
    setStartDateError(null); // Reset lỗi
    setEndDateError(null); // Reset lỗi
    onClose();
  };

  const statusValue = SelectedStatus?.value
    ? Number(SelectedStatus.value)
    : null;

  const Addproject = async () => {
    if (!Logo) {
      dispatch(noticeActions.setNotification("Please upload a logo"));
      dispatch(noticeActions.setIsShowNotice(true));
      return;
    }
    const data = {
      Title: Title.trim(),
      Logo: Logo,
      Description: Description.trim(),
      Owner: Owner,
      CampaignTitle: SelectedCampaign?.label || "",
      Duration: Duration.trim(),
      StartDate: StartDate || "",
      EndDate: EndDate || "",
      Address: Address.trim(),
      LimitedMember: LimitedMember || 0,
      Member: 0,
      Status: statusValue || 0,
      GroupLink: GroupLink || "null",
      Reason: null,
      UserId: IDUser,
      CampaignId: SelectedCampaign?.value.toString() || "",
    };
    try {
      setLoading(true);
      console.log("loading ", loading);
      const response = (await apiService.addproject(
        data
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }
      dispatch(
        noticeActions.setNotificationSuccess("Add project successfully")
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
      refetch();
    } catch (error) {
      console.error("Error message:", error);
      let message = "Add project failed";
      if (error && typeof error === "object" && "message" in error) {
        message = (error as Error).message;
      }
      dispatch(noticeActions.setNotification(message));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      setLoading(false);
      console.log("loading ", loading);
      ClosedModal();
    }
  };

  const role = useAppSelector((state) => state.authStore.role)
    .toLocaleLowerCase()
    .trim();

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
                <Upload
                  accept="image/*"
                  fileList={
                    Logo
                      ? [
                          {
                            uid: "-1",
                            name: Logo.name,
                            status: "done",
                            url: previewImage,
                          },
                        ]
                      : []
                  }
                  onChange={handleImageChange}
                  beforeUpload={() => false}
                  maxCount={1}
                  style={{ border: "1px solid black" }}
                >
                  <img
                    src={previewImage}
                    alt="Project Logo"
                    className="logo-image"
                    style={{ paddingTop: "10px" }}
                  />
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ color: "#00bfff", fontWeight: "400" }}>
                      Upload image here
                    </span>
                  </div>
                </Upload>
              </div>
            </div>
            <div className="form-input">
              <div className="input-colum">
                <div className="input-long">
                  <div className="item-input">
                    <h2>
                      Title<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input onChange={setTitle} placeHolder="" value={Title} />
                  </div>
                  <div className="item-input">
                    <h2>
                      Address<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setAddress}
                      placeHolder=""
                      value={Address}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Duration<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setDuration}
                      placeHolder=""
                      value={Duration}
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
                      Group Link<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setGrouplinkTex}
                      placeHolder=""
                      value={GroupLink}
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
                      disable={role !== "admin"}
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
                        LimitedMember !== null ? LimitedMember.toString() : ""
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
                      value={StartDate || ""}
                      type="date"
                    />
                    {startDateError && (
                      <span className="error-message">{startDateError}</span>
                    )}
                  </div>
                  <div className="item-input">
                    <h2>
                      End date<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setEnddate}
                      placeHolder=""
                      value={EndDate || ""}
                      type="date"
                    />
                    {endDateError && (
                      <span className="error-message">{endDateError}</span>
                    )}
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
              </div>
              <div className="item-input-description">
                <div className="description">
                  <h2>Description</h2>
                  <Input
                    as="textarea"
                    onChange={setDescription}
                    placeHolder=""
                    value={Description}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-btn">
            <Button label="Thoát" onClick={ClosedModal} className="btn-exit" />
            <Button
              label={loading ? "loading..." : "Add"}
              onClick={handleOnchange}
              className="btn-delete"
              dis={
                !Title.trim() ||
                !Owner.trim() ||
                !Address.trim() ||
                !Duration.trim() ||
                !SelectedCampaign ||
                !StartDate ||
                !EndDate ||
                !LimitedMember ||
                !Logo ||
                loading
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormAdd;
