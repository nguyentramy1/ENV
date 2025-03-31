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
import ImageBg from "../../../../Assets/Image/Image-Bg.svg";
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
  const [Address, setTexAddress] = useState(""); // Đồng bộ PascalCase
  const [Duration, setTexDuration] = useState(""); // Đồng bộ PascalCase
  const [SelectedCampaign, setSelectedCampaign] = useState<optionType | null>(
    null
  );
  const [LimitedMember, setLimittedMember] = useState<number | null>(null); // Đồng bộ PascalCase
  const [StartDate, setStartDate] = useState<string | null>(null); // Đồng bộ PascalCase
  const [EndDate, setEndDate] = useState<string | null>(null); // Đồng bộ PascalCase
  const [Logo, setLogo] = useState<File | null>(null);
  const [GroupLink, setGrouplink] = useState(""); // Đồng bộ PascalCase
  const [SelectedStatus, setSelectedStatus] = useState<optionType | null>(null);
  const [Description, setTexDescription] = useState(""); // Đồng bộ PascalCase
  const [previewImage, setPreviewImage] = useState<string>(ImageBg); // Ảnh xem trước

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
  const setStartdate = (e: string) => {
    const date = new Date(e);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ");
      return;
    }
    setStartDate(e);
  };
  const setEnddate = (e: string) => {
    const date = new Date(e);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ");
      return;
    }
    setEndDate(e);
  };

  const dispatch = useDispatch();
  const campaignOption = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );
  const IDUser = useAppSelector((state) => state.ProfileStore.userId);

  // Xử lý upload file
  const handleImageChange = (info: UploadChangeParam) => {
    const file = info.fileList[0]?.originFileObj; // Lấy file gốc
    console.log("onChange triggered:", info); // Debug toàn bộ info
    console.log("Selected file:", file); // Debug file
    if (file) {
      setLogo(file); // Lưu file vào state Logo
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setPreviewImage(e.target.result as string); // Cập nhật ảnh xem trước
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
    setPreviewImage(ImageBg); // Reset ảnh xem trước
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
      Member: 1,
      Status: statusValue || 0,
      GroupLink: GroupLink || "null",
      Reason: null,
      UserId: IDUser,
      CampaignId: SelectedCampaign?.value.toString() || "",
    };
    try {
      console.log("addprojectdta ", data);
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
      ClosedModal();
    }
  };

  const role = useAppSelector((state) => state.authStore.role)
    .toLocaleLowerCase()
    .trim();
  // console.log("data ưe: ", {
  //   Title,
  //   Owner,
  //   Address,
  //   Duration,
  //   SelectedCampaign,
  //   SelectedStatus,
  //   StartDate,
  //   EndDate,
  //   LimitedMember,
  //   Logo,
  // });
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
                  beforeUpload={() => false} // Ngăn upload tự động
                  maxCount={1}
                >
                  <img
                    src={previewImage} // Hiển thị ảnh xem trước hoặc ảnh mặc định
                    alt="Project Logo"
                    className="logo-image"
                  />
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
              label="Add"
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
                !Logo // Thêm kiểm tra Logo
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormAdd;
