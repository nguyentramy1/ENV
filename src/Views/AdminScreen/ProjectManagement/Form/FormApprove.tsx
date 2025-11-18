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
import { useAppSelector } from "../../../../store";
type Props = {
  onClose: () => void;
  isOpen: boolean;
  idProject: string;
};

const FormPending: React.FC<Props> = ({ onClose, isOpen, idProject }) => {
  const { ProjectData, refetch } = useOneProjectData(idProject);
  const [Title, setTexTitle] = useState("");
  const [address, setTexAddress] = useState("");
  const [duration, setTexDuration] = useState("");
  const [SelectedCampaign, setSelectedCampaign] = useState<optionType | null>(
    null
  );
  const [GroupLink, setGrouplink] = useState(""); // Đồng bộ PascalCase
  const [limitedMember, setLimittedMember] = useState<number | null>(null);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [SelectedStatus, setSelectedStatus] = useState<optionType | null>(null);
  const [description, setTexDescription] = useState("");
  const [IdUser, setIdUser] = useState("");
  const [Owner, setOwner] = useState("");
  const [reason, setReason] = useState("");
  const [isReject, setIsReject] = useState(false);
  const campaignOption = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );
  const statusValue = SelectedStatus?.value
    ? Number(SelectedStatus.value)
    : null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ:", dateString);
      return null;
    }
    return date.toISOString().split("T")[0]; // Cắt phần thời gian, chỉ lấy "yyyy-MM-dd"
  };
  useEffect(() => {
    if (isOpen) {
      refetch();
    }
  }, [isOpen]);
  const handleSaveReason = (reasonValue: string) => {
    setReason(reasonValue); // Lưu reason để sử dụng ở trang khác
    console.log("Reason saved:", reasonValue);
  };
  useEffect(() => {
    if (ProjectData) {
      //set dữ liệu đầu vào
      setTexTitle(ProjectData.title);
      setTexAddress(ProjectData.address);
      setTexDuration(ProjectData.duration);
      const foundCampaign = campaignOption.find(
        (c) =>
          c.label.toLocaleLowerCase().trim() ===
          ProjectData.campaignTitle?.toLocaleLowerCase().trim()
      );

      setSelectedCampaign(foundCampaign || null); // Nếu không tìm thấy, gán `null`

      // Cập nhật SelectedStatus dựa vào ProjectData.status
      const foundStatus = fixedStatusAdmin.find((s) => {
        return s.value === ProjectData.status.toString();
      });
      setSelectedStatus(foundStatus || null);

      // Cập nhật limitedMember (tránh lỗi undefined hoặc null)
      setLimittedMember(ProjectData.limitedMember ?? 0);
      setStartDate(
        ProjectData.startDate ? formatDate(ProjectData.startDate) : ""
      );
      setEndDate(ProjectData.endDate ? formatDate(ProjectData.endDate) : "");
      setTexDescription(ProjectData.description);
      setIdUser(ProjectData.userId);
      setOwner(ProjectData.owner);
      setGrouplink(ProjectData.groupLink);
    }
  }, [ProjectData]); // Chạy lại khi ProjectData thay đổi

  const ClosedModal = () => {
    setReason("");
    onClose();
  };
  const data = {
    Id: idProject,
    Title: Title.trim(),
    Logo: null,
    Description: description.trim(),
    Owner: ProjectData?.owner || "",
    CampaignTitle: SelectedCampaign?.label || "",
    Duration: duration.trim(),
    StartDate: startDate || "",
    EndDate: endDate || "",
    Address: address.trim(),
    LimitedMember: limitedMember || 0,
    Member: ProjectData?.member || 0,
    Status: 0,
    GroupLink: GroupLink || "null",
    Reason: null,
    UserId: IdUser,
    CampaignId: SelectedCampaign?.value.toString() || "",
    Action: 1,
  };
  const dispatch = useDispatch(); // Sử dụng useDispatch để gọi action
  const Approveproject = async () => {
    const updatedData = {
      ...data,
      Action: 1, // Dùng trực tiếp `newStatus`
    };
    try {
      console.log("Editrojectdta approve ", updatedData);
      const response = (await apiService.approveproject(
        idProject,
        updatedData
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
  const Rejectproject = async () => {
    setTokenHeader(sessionStorage.getItem("token"));
    // Cập nhật trạng thái mới
    const newStatus = fixedStatusAdmin[3];

    const updatedData = {
      ...data,
      Action: 2,
      Reason: reason, // Dùng trực tiếp `newStatus`
    };
    try {
      console.log("Editrojectdta reject ", updatedData);
      const response = (await apiService.approveproject(
        idProject,
        updatedData
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }

      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess(
          "Update project status successfully"
        )
      );
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
    } catch (error) {
      console.error("Erorr message:", error);
      let message = "Update project status failed!";
      if (error && typeof error === "object" && "message" in error) {
        message = (error as Error).message;
      }
      // dispatch(noticeActions.setNotification(message));
      // dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      refetch();
      ClosedModal();
    }
  };

  const handleOnchange = () => {
    Approveproject();
    console.log("status", SelectedStatus);
  };
  const handleReject = () => {
    if (reason != "") {
      console.log("đây là reason :", reason);
      Rejectproject();
      ClosedModal();
    } else if (reason === "") {
      setIsReject(true);
    }
  };
  const getIframeUrl = (logo?: string) => {
    if (!logo) return "https://via.placeholder.com/200"; // URL mặc định nếu không có logo
    if (logo.includes("drive.google.com")) {
      const id = logo.match(/id=([^&]+)/)?.[1];
      return id ? `https://drive.google.com/file/d/${id}/preview` : logo;
    }
    return logo;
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
          <h1>Project approval</h1>
          <div className="form-container">
            <div className="infor-project">
              <div className="project-logo">
                {ProjectData?.logo.includes("drive.google.com") ? (
                  <iframe
                    width="200"
                    src={getIframeUrl(ProjectData.logo)}
                    title="Profile Avatar"
                  />
                ) : (
                  <img
                    src={ProjectData ? getIframeUrl(ProjectData.logo) : ImageBg}
                    alt="Profile Avatar"
                    width="200"
                  />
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
            <div className="form-input-pending">
              <div className="input-colum">
                <div className="input-long">
                  <div className="item-input">
                    <h2>Title</h2>
                    <span>{Title}</span>
                  </div>
                  <div className="item-input">
                    <h2 className="pending">Address</h2>
                    <span>{address}</span>
                  </div>
                  <div className="item-input">
                    <h2>Duration</h2>
                    <span>{duration}</span>
                  </div>
                  <div className="item-input">
                    <h2>Campaign</h2>
                    <span>{SelectedCampaign?.label ?? "Null"}</span>
                  </div>
                  <div className="item-input">
                    <h2>Group Link</h2>
                    <span>{GroupLink ?? "Null"}</span>
                  </div>
                </div>

                <div className="input-short">
                  <div className="item-input">
                    <h2>Status</h2>
                    <span>{SelectedStatus?.label}</span>
                  </div>
                  <div className="item-input">
                    <h2 className="pending">Limited member</h2>
                    <span>
                      {limitedMember !== null
                        ? limitedMember.toString()
                        : "Null"}
                    </span>
                  </div>
                  <div className="item-input">
                    <h2>Start date</h2>
                    <span>{startDate ? startDate : "Null"}</span>
                  </div>
                  <div className="item-input">
                    <h2>End date</h2>
                    <span>{endDate ? endDate : "Null"}</span>
                  </div>
                  <div className="item-input">
                    <h2>Owner</h2>
                    <span>{Owner ?? "Null"}</span>
                  </div>
                </div>
              </div>
              <div className="item-input-description">
                <div className="description">
                  <h2>Description</h2>
                  <Input
                    as="textarea"
                    onChange={() => {}}
                    placeHolder=""
                    value={description}
                  />
                </div>
              </div>
            </div>
          </div>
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

export default FormPending;
