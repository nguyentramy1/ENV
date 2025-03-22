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

const FormPending: React.FC<Props> = ({ onClose, isOpen, idProject }) => {
  const { ProjectData, refetch } = useOneProjectData(idProject);
  const [Title, setTexTitle] = useState("");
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
  const [IdUser, setIdUser] = useState("");
  const [FullName, setFullName] = useState("");
  const [reason, setReason] = useState("");
  const [isReject, setIsReject] = useState(false);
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

  const ClosedModal = () => {
    onClose();
  };
  const data = {
    id: idProject,
    title: Title.trim(),
    logo: Title.trim(),
    description: description.trim(),
    owner: ProjectData?.owner || "",
    campaignTitle: SelectedCampaign?.label || "",
    duration: duration.trim(),
    startDate: startDate || "",
    endDate: endDate || "",
    address: address.trim(),
    limitedMember: limitedMember || 0,
    member: ProjectData?.member || 0,
    status: statusValue ?? ProjectData?.status ?? 0,
    userId: IdUser,
    campaignId: SelectedCampaign?.value.toString() || "",
  };
  const dispatch = useDispatch(); // Sử dụng useDispatch để gọi action
  const Editproject = async () => {
    setTokenHeader(sessionStorage.getItem("token"));
    // Cập nhật trạng thái mới
    const newStatus = reason !== "" ? fixedStatusAdmin[3] : fixedStatusAdmin[1];

    const updatedData = {
      ...data,
      status: Number(newStatus.value) || 0, // Dùng trực tiếp `newStatus`
    };

    // try {
    //   console.log("Editrojectdta ", data);
    //   const response = (await apiService.editproject(
    //     idProject,
    //     updatedData
    //   )) as unknown as apiResponse<nullData>;
    //   if (!response) {
    //     throw new Error("Network response was not ok");
    //   }

    //   // Gọi action để hiển thị thông báo
    //   dispatch(
    //     noticeActions.setNotificationSuccess("Edit project successfully")
    //   );
    //   dispatch(noticeActions.setIsShowNoticeSuccess(true));
    // } catch (error) {
    //   console.error("Erorr message:", error);
    //   let message = "Something went wrong!";
    //   if (error && typeof error === "object" && "message" in error) {
    //     message = (error as Error).message;
    //   }
    //   dispatch(noticeActions.setNotification(message));
    //   dispatch(noticeActions.setIsShowNotice(true));
    // } finally {
    //   refetch();
    //   ClosedModal();
    // }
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
      const foundCampaign = fakeCampaigns.find(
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
      setFullName(ProjectData.owner);
    }
  }, [ProjectData]); // Chạy lại khi ProjectData thay đổi

  const handleOnchange = () => {
    console.log("Data to updtae", data);
    // setSelectedStatus(fixedStatusAdmin[1]);

    Editproject();
    console.log("status", SelectedStatus);
  };
  const handleReject = () => {
    if (reason != "") {
      console.log("đây là reason :", reason);
      Editproject();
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
          <h1>Project approval</h1>
          <div className="form-container">
            <div className="infor-project">
              <div className="project-logo">
                {ProjectData?.logo == null ? (
                  <img
                    src={ImageBg}
                    alt="Project Logo"
                    className="logo-image"
                  />
                ) : (
                  <img
                    src={ProjectData?.logo}
                    alt="Project Logo"
                    className="logo-image"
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
