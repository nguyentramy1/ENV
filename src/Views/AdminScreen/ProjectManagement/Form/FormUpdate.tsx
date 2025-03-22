import React, { useEffect, useState } from "react";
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
import customParseFormat from "dayjs/plugin/customParseFormat";
import dayjs from "dayjs";
import {
  fixedStatus,
  fixedStatusAdmin,
  fixedStatusPending,
  fixedStatusReject,
} from "../../FixData";
import useOneProjectData from "../data/DataProject";
import ImageBg from "../../../../Assets/Image/Image-Bg.svg";
import { useAppSelector } from "../../../../store";
import { DatePicker } from "antd";
import { Upload } from "antd";
import { UploadChangeParam } from "antd/es/upload/interface";
type Props = {
  onClose: () => void;
  isOpen: boolean;
  idProject: string;
};

const FormUpdate: React.FC<Props> = ({ onClose, isOpen, idProject }) => {
  const { ProjectData, refetch } = useOneProjectData(idProject);
  const [Title, setTexTitle] = useState("");
  const [Owner, setTexOwner] = useState("");
  const [address, setTexAddress] = useState("");
  const [duration, setTexDuration] = useState("");
  const [SelectedCampaign, setSelectedCampaign] = useState<optionType | null>(
    null
  );
  const [Logo, setLogo] = useState<File | null>(null);
  const [limitedMember, setLimittedMember] = useState<number | null>(null);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [SelectedStatus, setSelectedStatus] = useState<optionType | null>(null);
  const [description, setTexDescription] = useState("");
  const [IdUser, setIdUser] = useState("");
  const [previewImage, setPreviewImage] = useState<string>(ImageBg); // Ảnh xem trước
  const campaignOption = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );
  const [GroupLink, setGrouplink] = useState(""); // Đồng bộ PascalCase
  const statusValue = SelectedStatus?.value
    ? Number(SelectedStatus.value)
    : null;
  const setTitle = (e: string) => {
    setTexTitle(e);
  };
  const setGrouplinkTex = (e: string) => setGrouplink(e);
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
  // Xử lý upload file
  const handleImageChange = (info: UploadChangeParam) => {
    const file = info.fileList[0]?.originFileObj; // Lấy file gốc
    console.log("ban đầu:", previewImage); // Debug toàn bộ info
    console.log("Selected file:", file); // Debug file
    if (file) {
      setLogo(file); // Lưu file vào state Logo
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setPreviewImage(e.target?.result as string); // Cập nhật ảnh xem trước
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Hàm xử lý khi chọn ngày
  const handleStartDateChange = (date: any) => {
    if (date) {
      // Định dạng ngày thành chuỗi, ví dụ "DD/MM/YYYY"
      const formattedDate = date.format("DD/MM/YYYY");
      setStartDate(formattedDate);
      //   console.log(formattedDate);
    } else {
      setStartDate(null); // Nếu người dùng xóa ngày
    }
  };
  const handleEndDateChange = (date: any) => {
    if (date) {
      // Định dạng ngày thành chuỗi, ví dụ "DD/MM/YYYY"
      const formattedDate = date.format("DD/MM/YYYY");
      setEndDate(formattedDate);
      //   console.log(formattedDate);
    } else {
      setEndDate(null); // Nếu người dùng xóa ngày
    }
  };
  dayjs.extend(customParseFormat);
  // Hàm phân tích ngày từ định dạng ISO hoặc DD/MM/YYYY
  const parseDate = (dateString: string | null) => {
    if (!dateString) return null;

    // Thử phân tích định dạng ISO (YYYY-MM-DDTHH:mm:ss)
    let parsed = dayjs(dateString);
    if (parsed.isValid()) {
      return parsed;
    }

    // Nếu không phải ISO, thử phân tích định dạng DD/MM/YYYY
    parsed = dayjs(dateString, "DD/MM/YYYY", true);
    return parsed.isValid() ? parsed : null;
  };

  const ClosedModal = () => {
    setSelectedStatus(null);
    setSelectedCampaign(null);
    setTitle("");
    setStartDate(null);
    setEndDate(null);
    setLimittedMember(null);
    setDescription("");
    setDuration("");
    setAddress("");
    setPreviewImage("");
    setGrouplink("");
    setTexOwner("");
    onClose();
    setLogo(null);
  };

  const dispatch = useDispatch(); // Sử dụng useDispatch để gọi action
  const Editproject = async () => {
    if (!Logo) {
      dispatch(noticeActions.setNotification("Please upload a logo"));
      dispatch(noticeActions.setIsShowNotice(true));
      return;
    }
    const data = {
      Id: idProject,
      Title: Title.trim(),
      Logo: Logo,
      Description: description.trim(),
      Owner: Owner.trim(),
      CampaignTitle: SelectedCampaign?.label || "",
      Duration: duration.trim(),
      StartDate: startDate
        ? dayjs(startDate, "DD/MM/YYYY").format("YYYY-MM-DD")
        : "",
      EndDate: endDate ? dayjs(endDate, "DD/MM/YYYY").format("YYYY-MM-DD") : "",
      Address: address.trim(),
      LimitedMember: limitedMember || 0,
      Member: ProjectData?.member || 0,
      Status: statusValue ?? ProjectData?.status ?? 0,
      GroupLink: GroupLink || "null",
      Reason: null,
      UserId: IdUser,
      CampaignId: SelectedCampaign?.value.toString() || "",
      Action: 0,
    };
    try {
      console.log("Editrojectdta ", data);
      const response = (await apiService.editproject(
        idProject,
        data
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }

      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess("Edit project successfully")
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Erorr message:", error);
      let message = "Something went wrong!";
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
  useEffect(() => {
    if (isOpen) {
      refetch();
    }
  }, [isOpen]);
  const statusLabels: Record<number, string> = {
    0: "Pending",
    1: "InProgress",
    2: "Completed",
    3: "Rejected",
  };
  useEffect(() => {
    if (ProjectData) {
      //set dữ liệu đầu vào
      setTexTitle(ProjectData.title);
      setAddress(ProjectData.address);
      setDuration(ProjectData.duration);
      const foundCampaign = campaignOption.find(
        (c) =>
          c.label.toLocaleLowerCase().trim() ===
          ProjectData.campaignTitle?.toLocaleLowerCase().trim()
      );

      setSelectedCampaign(foundCampaign || null);

      // Cập nhật SelectedStatus dựa vào ProjectData.status
      const foundStatus = fixedStatusAdmin.find((s) => {
        return s.label === statusLabels[ProjectData?.status];
      });
      setSelectedStatus(foundStatus || null);

      // Cập nhật limitedMember (tránh lỗi undefined hoặc null)
      setLimittedMember(ProjectData.limitedMember ?? 0);
      if (ProjectData.startDate) {
        const parsedStartDate = parseDate(ProjectData.startDate);
        if (parsedStartDate) {
          handleStartDateChange(parsedStartDate);
        } else {
          setStartDate(null);
        }
      } else {
        setStartDate(null);
      }
      if (ProjectData.endDate) {
        const parsedEndDate = parseDate(ProjectData.endDate);
        if (parsedEndDate) {
          handleEndDateChange(parsedEndDate);
        } else {
          setEndDate(null);
        }
      } else {
        setEndDate(null);
      }
      setGrouplink(ProjectData.groupLink);
      setDescription(ProjectData.description);
      setIdUser(ProjectData.userId);
      setTexOwner(ProjectData.owner);
      setPreviewImage(ProjectData?.logo as string);
    }
  }, [isOpen, ProjectData]); // Chạy lại khi ProjectData thay đổi
  const hasChanges = () => {
    return (
      Title !== ProjectData?.title ||
      GroupLink !== ProjectData?.groupLink ||
      Owner !== ProjectData?.owner ||
      description !== ProjectData?.description ||
      SelectedCampaign?.label !== ProjectData?.campaignTitle ||
      duration !== ProjectData?.duration ||
      startDate !== ProjectData?.startDate ||
      endDate !== ProjectData?.endDate ||
      address !== ProjectData?.address ||
      limitedMember !== ProjectData?.limitedMember ||
      SelectedStatus?.label !==
        (ProjectData?.status !== undefined
          ? statusLabels[ProjectData?.status]
          : "")
    );
  };
  const handleOnchange = () => {
    Editproject();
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
          <h1>Update project</h1>
          <div className="form-container">
            <div className="infor-project">
              <div className="project-logo">
                {ProjectData?.logo == null ? (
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
                ) : (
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
                )}
              </div>

              <div className="item">
                ID: <span>{idProject}</span>
              </div>
              <div className="item">
                User ID: <span>{ProjectData?.userId}</span>
              </div>
              <div className="item">
                Member: <span>{ProjectData?.member}</span>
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
                      placeHolder="Choose campaign"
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
                      options={
                        ProjectData?.status === 3
                          ? fixedStatusReject
                          : ProjectData?.status !== 0
                          ? fixedStatus
                          : fixedStatusPending
                      }
                      onChange={setSelectedStatus}
                      selected={SelectedStatus?.label}
                      placeHolder={"Status"}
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
                    <DatePicker
                      onChange={handleStartDateChange}
                      value={parseDate(startDate)}
                      placeholder="Start date"
                      format="DD/MM/YYYY"
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      End date<span style={{ color: "red" }}>*</span>
                    </h2>
                    <DatePicker
                      onChange={handleEndDateChange}
                      value={parseDate(endDate)}
                      placeholder="End date"
                      format="DD/MM/YYYY"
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
                    value={description}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-btn">
            <Button label="Cancel" onClick={ClosedModal} className="btn-exit" />
            <Button
              label="Save"
              onClick={handleOnchange}
              className="btn-delete"
              dis={!hasChanges()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormUpdate;
