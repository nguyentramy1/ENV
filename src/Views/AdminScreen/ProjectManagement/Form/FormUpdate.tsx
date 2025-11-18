import React, { useEffect, useState } from "react";
import ButtonS from "../../../../Components/Button/Button";
import { apiResponse, nullData } from "../../../../AxiosConfig/DataType";
import { apiService } from "../../../../AxiosConfig/apiService";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import "./Form.scss";
import Input from "../../../../Components/Input/Input";
import DropDownField, {
  optionType,
} from "../../../../Components/FieldDropDown/DropDownField";
import customParseFormat from "dayjs/plugin/customParseFormat";
import dayjs from "dayjs";
import { fixedStatus, fixedStatusAdmin } from "../../FixData";
import { EditOutlined } from "@ant-design/icons";
import useOneProjectData from "../data/DataProject";
import ImageBg from "../../../../Assets/Image/Image-Bg.svg";
import { useAppSelector } from "../../../../store";
import { DatePicker } from "antd";
import { Upload, Button } from "antd";
import { UploadChangeParam } from "antd/es/upload/interface";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  idProject: string;
};

interface ProjectFormData {
  Id: string;
  Title: string;
  Owner: string;
  Address: string;
  Duration: string;
  Campaign: optionType | null;
  Logo: File | null;
  LimitedMember: number | null;
  StartDate: string | null;
  EndDate: string | null;
  Status: optionType | null;
  Description: string;
  UserId: string;
  PreviewImage: string;
  GroupLink: string;
  Member: number;
  CampaignId: string;
  StatusValue: number | null;
  IsLogoChanged: boolean;
}

const FormUpdate: React.FC<Props> = ({ onClose, isOpen, idProject }) => {
  const { ProjectData, refetch } = useOneProjectData(idProject);
  const campaignOption = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );
  const Role = useAppSelector((state) => state.authStore.role);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState<ProjectFormData>({
    Id: idProject,
    Title: "",
    Owner: "",
    Address: "",
    Duration: "",
    Campaign: null,
    Logo: null,
    LimitedMember: null,
    StartDate: null,
    EndDate: null,
    Status: null,
    Description: "",
    UserId: "",
    PreviewImage: ImageBg,
    GroupLink: "",
    Member: 0,
    CampaignId: "",
    StatusValue: null,
    IsLogoChanged: false,
  });

  // Thêm state cho thông báo lỗi
  const [startDateError, setStartDateError] = useState<string | null>(null);
  const [endDateError, setEndDateError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && ProjectData) {
      const statusLabels: Record<number, string> = {
        0: "Pending",
        1: "InProgress",
        2: "Completed",
        3: "Rejected",
      };

      const foundCampaign = campaignOption.find(
        (c) =>
          c.label.toLocaleLowerCase().trim() ===
          ProjectData.campaignTitle?.toLocaleLowerCase().trim()
      );

      const foundStatus = fixedStatusAdmin.find(
        (s) => s.label === statusLabels[ProjectData?.status]
      );

      setFormData((prev) => ({
        ...prev,
        Id: idProject,
        Title: ProjectData.title || "",
        Owner: ProjectData.owner || "",
        Address: ProjectData.address || "",
        Duration: ProjectData.duration || "",
        Campaign: foundCampaign || null,
        LimitedMember: ProjectData.limitedMember ?? 0,
        StartDate: ProjectData.startDate
          ? dayjs(ProjectData.startDate).format("DD/MM/YYYY")
          : null,
        EndDate: ProjectData.endDate
          ? dayjs(ProjectData.endDate).format("DD/MM/YYYY")
          : null,
        Status: foundStatus || null,
        Description: ProjectData.description || "",
        UserId: ProjectData.userId || "",
        PreviewImage: ProjectData.logo || ImageBg,
        GroupLink: ProjectData.groupLink || "",
        Member: ProjectData.member || 0,
        CampaignId: foundCampaign?.value.toString() || "",
        StatusValue: ProjectData.status ?? 0,
      }));
    }
  }, [isOpen, ProjectData, campaignOption]);

  const handleImageChange = (info: UploadChangeParam) => {
    const file = info.fileList[0]?.originFileObj;
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setFormData((prev) => ({
        ...prev,
        Logo: file,
        PreviewImage: previewUrl,
        IsLogoChanged: true,
      }));
    }
  };

  const getIframeUrl = (logo?: string) => {
    if (!logo) return "https://via.placeholder.com/200";
    if (logo.includes("drive.google.com")) {
      const id = logo.match(/id=([^&]+)/)?.[1];
      return id ? `https://drive.google.com/file/d/${id}/preview` : logo;
    }
    return logo;
  };

  const handleStartDateChange = (date: any) => {
    if (date) {
      const formattedDate = date.format("DD/MM/YYYY");
      const parsedStartDate = dayjs(formattedDate, "DD/MM/YYYY");
      const parsedEndDate = formData.EndDate
        ? dayjs(formData.EndDate, "DD/MM/YYYY")
        : null;

      if (parsedEndDate && parsedStartDate.isAfter(parsedEndDate)) {
        setStartDateError("Start date cannot be after end date");
        setFormData((prev) => ({ ...prev, StartDate: null }));
      } else {
        setStartDateError(null);
        setFormData((prev) => ({ ...prev, StartDate: formattedDate }));
        // Kiểm tra ngược lại với EndDate
        if (parsedEndDate && parsedEndDate.isBefore(parsedStartDate)) {
          setEndDateError("End date cannot be before start date");
          setFormData((prev) => ({ ...prev, EndDate: null }));
        } else {
          setEndDateError(null);
        }
      }
    } else {
      setStartDateError(null);
      setFormData((prev) => ({ ...prev, StartDate: null }));
    }
  };

  const handleEndDateChange = (date: any) => {
    if (date) {
      const formattedDate = date.format("DD/MM/YYYY");
      const parsedEndDate = dayjs(formattedDate, "DD/MM/YYYY");
      const parsedStartDate = formData.StartDate
        ? dayjs(formData.StartDate, "DD/MM/YYYY")
        : null;

      if (parsedStartDate && parsedEndDate.isBefore(parsedStartDate)) {
        setEndDateError("End date cannot be before start date");
        setFormData((prev) => ({ ...prev, EndDate: null }));
      } else {
        setEndDateError(null);
        setFormData((prev) => ({ ...prev, EndDate: formattedDate }));
      }
    } else {
      setEndDateError(null);
      setFormData((prev) => ({ ...prev, EndDate: null }));
    }
  };

  dayjs.extend(customParseFormat);

  const parseDate = (dateString: string | null) => {
    if (!dateString) return null;
    let parsed = dayjs(dateString);
    if (parsed.isValid()) return parsed;
    parsed = dayjs(dateString, "DD/MM/YYYY", true);
    return parsed.isValid() ? parsed : null;
  };

  const ClosedModal = () => {
    setFormData({
      Id: idProject,
      Title: "",
      Owner: "",
      Address: "",
      Duration: "",
      Campaign: null,
      Logo: null,
      LimitedMember: null,
      StartDate: null,
      EndDate: null,
      Status: null,
      Description: "",
      UserId: "",
      PreviewImage: ImageBg,
      GroupLink: "",
      Member: 0,
      CampaignId: "",
      StatusValue: null,
      IsLogoChanged: false,
    });
    setStartDateError(null); // Reset lỗi
    setEndDateError(null); // Reset lỗi
    onClose();
  };

  const Editproject = async () => {
    try {
      const data = {
        Id: formData.Id,
        Title: formData.Title.trim(),
        Description: formData.Description.trim(),
        Owner: formData.Owner.trim(),
        CampaignTitle: formData.Campaign?.label || "",
        Duration: formData.Duration.trim(),
        StartDate: formData.StartDate
          ? dayjs(formData.StartDate, "DD/MM/YYYY").format("YYYY-MM-DD")
          : "",
        EndDate: formData.EndDate
          ? dayjs(formData.EndDate, "DD/MM/YYYY").format("YYYY-MM-DD")
          : "",
        Address: formData.Address.trim(),
        LimitedMember: formData.LimitedMember || 0,
        Member: formData.Member || 0,
        Status: formData.StatusValue
          ? formData.StatusValue === 2
            ? 1
            : formData.StatusValue
          : ProjectData?.status ?? 0,
        GroupLink: formData.GroupLink || "null",
        Reason: "null",
        UserId: formData.UserId,
        CampaignId: formData.Campaign?.value.toString() || "",
        Action: formData.StatusValue == 2 ? 3 : 0,
        Logo: formData.Logo,
      };

      console.log("Editproject data:", data);
      const response = (await apiService.editproject(
        idProject,
        data
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Phản hồi mạng không ổn");
      }

      dispatch(
        noticeActions.setNotificationSuccess("Chỉnh sửa dự án thành công")
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Thông báo lỗi:", error);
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

  useEffect(() => {
    if (isOpen) {
      refetch();
    }
  }, [isOpen]);

  const hasChanges = () => {
    return (
      formData.Title !== ProjectData?.title ||
      formData.GroupLink !== ProjectData?.groupLink ||
      formData.Owner !== ProjectData?.owner ||
      formData.Description !== ProjectData?.description ||
      formData.Campaign?.label !== ProjectData?.campaignTitle ||
      formData.Duration !== ProjectData?.duration ||
      formData.StartDate !== ProjectData?.startDate ||
      formData.EndDate !== ProjectData?.endDate ||
      formData.Address !== ProjectData?.address ||
      formData.LimitedMember !== ProjectData?.limitedMember ||
      formData.Status?.label !==
        (ProjectData?.status !== undefined
          ? { 0: "Pending", 1: "InProgress", 2: "Completed", 3: "Rejected" }[
              ProjectData.status
            ]
          : "") ||
      formData.IsLogoChanged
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
              <div>
                {formData.PreviewImage.includes("drive.google.com") ? (
                  <iframe
                    width="200"
                    src={getIframeUrl(formData.PreviewImage)}
                    title="Profile Avatar"
                  />
                ) : (
                  <img
                    src={formData.PreviewImage}
                    alt="Profile Avatar"
                    width="200"
                  />
                )}
                <Upload
                  accept="image/*"
                  fileList={
                    formData.Logo
                      ? [
                          {
                            uid: "-1",
                            name: formData.Logo.name,
                            status: "done",
                            url: URL.createObjectURL(formData.Logo),
                          },
                        ]
                      : []
                  }
                  onChange={handleImageChange}
                  beforeUpload={() => false}
                  maxCount={1}
                >
                  <Button>
                    Edit Image <EditOutlined className="edit-icon" />
                  </Button>
                </Upload>
              </div>
              <div className="item">
                Member: <span>{formData.Member}</span>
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
                      onChange={(e: string) =>
                        setFormData({ ...formData, Title: e })
                      }
                      placeHolder=""
                      value={formData.Title}
                      disable={Role === "User" && formData.StatusValue !== 0}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Address<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={(e: string) =>
                        setFormData({ ...formData, Address: e })
                      }
                      placeHolder=""
                      value={formData.Address}
                      disable={Role === "User" && formData.StatusValue !== 0}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Duration<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={(e: string) =>
                        setFormData({ ...formData, Duration: e })
                      }
                      placeHolder=""
                      value={formData.Duration}
                      disable={Role === "User" && formData.StatusValue !== 0}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Campaign<span style={{ color: "red" }}>*</span>
                    </h2>
                    <DropDownField
                      options={campaignOption}
                      onChange={(value) =>
                        setFormData({ ...formData, Campaign: value })
                      }
                      selected={formData.Campaign?.label}
                      placeHolder="Choose campaign"
                      disable={Role === "User" && formData.StatusValue !== 0}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Group Link<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={(e: string) =>
                        setFormData({ ...formData, GroupLink: e })
                      }
                      placeHolder="Enter grouplink"
                      value={formData.GroupLink}
                      disable={Role === "User" && formData.StatusValue !== 0}
                    />
                  </div>
                </div>
                <div className="input-short">
                  <div className="item-input">
                    <h2>
                      Status<span style={{ color: "red" }}>*</span>
                    </h2>
                    <DropDownField
                      options={fixedStatus}
                      onChange={(value) =>
                        setFormData({
                          ...formData,
                          Status: value,
                          StatusValue: value ? Number(value.value) : null,
                        })
                      }
                      selected={formData.Status?.label}
                      placeHolder="Status"
                      disable={
                        ProjectData?.status === 0 || ProjectData?.status === 3
                      }
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Limited member<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={(e: string) => {
                        const regex = /^[0-9]*$/;
                        if (regex.test(e)) {
                          setFormData((prev) => ({
                            ...prev,
                            LimitedMember: e === "" ? null : Number(e),
                          }));
                        }
                      }}
                      placeHolder=""
                      value={
                        formData.LimitedMember !== null
                          ? formData.LimitedMember.toString()
                          : ""
                      }
                      disable={Role === "User" && formData.StatusValue !== 0}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Start date<span style={{ color: "red" }}>*</span>
                    </h2>
                    <DatePicker
                      onChange={handleStartDateChange}
                      value={parseDate(formData.StartDate)}
                      placeholder="Start date"
                      format="DD/MM/YYYY"
                      disabled={Role === "User" && formData.StatusValue !== 0}
                    />
                    {startDateError && (
                      <span className="error-message">{startDateError}</span>
                    )}
                  </div>
                  <div className="item-input">
                    <h2>
                      End date<span style={{ color: "red" }}>*</span>
                    </h2>
                    <DatePicker
                      onChange={handleEndDateChange}
                      value={parseDate(formData.EndDate)}
                      placeholder="End date"
                      format="DD/MM/YYYY"
                      disabled={Role === "User" && formData.StatusValue !== 0}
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
                      onChange={(e: string) =>
                        setFormData({ ...formData, Owner: e })
                      }
                      placeHolder=""
                      value={formData.Owner}
                      disable={Role === "User" && formData.StatusValue !== 0}
                    />
                  </div>
                </div>
              </div>
              <div className="item-input-description">
                <div className="description">
                  <h2>Description</h2>
                  <Input
                    as="textarea"
                    onChange={(e: string) =>
                      setFormData({ ...formData, Description: e })
                    }
                    placeHolder=""
                    value={formData.Description}
                    disable={Role === "User" && formData.StatusValue !== 0}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-btn">
            <ButtonS
              label="Cancel"
              onClick={ClosedModal}
              className="btn-exit"
            />
            <ButtonS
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
