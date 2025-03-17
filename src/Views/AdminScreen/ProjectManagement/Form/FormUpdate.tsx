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

import {
  fixedStatus,
  fakeCampaigns,
  fixedStatusAdmin,
  fixedStatusPending,
  fixedStatusReject,
} from "../../FixData";
import useOneProjectData from "../data/DataProject";
import ImageBg from "../../../../Assets/Image/Image-Bg.svg";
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
  const [limitedMember, setLimittedMember] = useState<number | null>(null);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [SelectedStatus, setSelectedStatus] = useState<optionType | null>(null);
  const [description, setTexDescription] = useState("");
  const [IdUser, setIdUser] = useState("");
  const [FullName, setFullName] = useState("");
  const statusValue = SelectedStatus?.value
    ? Number(SelectedStatus.value)
    : null;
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
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ:", dateString);
      return null;
    }
    return date.toISOString().split("T")[0]; // Cắt phần thời gian, chỉ lấy "yyyy-MM-dd"
  };
  // const fullname = useAppSelector((state) => state.ProfileStore.fullname);
  // const IDUser = useAppSelector((state) => state.ProfileStore.userId);
  const [initialData, setInitialData] = useState({} as typeof data);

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

    onClose();
  };
  const data = {
    id: idProject,
    title: Title.trim(),
    logo: Title.trim(),
    description: description.trim(),
    owner: Owner.trim(),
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
      const foundCampaign = fakeCampaigns.find(
        (c) =>
          c.label.toLocaleLowerCase().trim() ===
          ProjectData.campaignTitle?.toLocaleLowerCase().trim()
      );

      setSelectedCampaign(foundCampaign || null); // Nếu không tìm thấy, gán `null`

      // Cập nhật SelectedStatus dựa vào ProjectData.status
      const foundStatus = fixedStatusAdmin.find((s) => {
        return s.label === statusLabels[ProjectData?.status];
      });
      setSelectedStatus(foundStatus || null);

      // Cập nhật limitedMember (tránh lỗi undefined hoặc null)
      setLimittedMember(ProjectData.limitedMember ?? 0);
      setStartDate(
        ProjectData.startDate ? formatDate(ProjectData.startDate) : ""
      );
      setEndDate(ProjectData.endDate ? formatDate(ProjectData.endDate) : "");
      setDescription(ProjectData.description);
      setIdUser(ProjectData.userId);
      setFullName(ProjectData.owner);
      //set vào biến
      const formattedData = {
        id: idProject,
        title: ProjectData.title || "",
        logo: ProjectData.title || "",
        description: ProjectData.description || "",
        owner: ProjectData.owner,
        campaignTitle: ProjectData.campaignTitle || "",
        duration: ProjectData.duration || "",
        startDate: formatDate(ProjectData.startDate) ?? "", // Chắc chắn giá trị luôn là string
        endDate: formatDate(ProjectData.endDate) ?? "", // Chắc chắn giá trị luôn là string
        address: ProjectData.address || "",
        limitedMember: ProjectData.limitedMember || 0,
        member: ProjectData.member,
        status: ProjectData.status || 0,
        userId: ProjectData.userId,
        campaignId: ProjectData.campaignId,
      };

      setInitialData(formattedData);
    }
  }, [ProjectData]); // Chạy lại khi ProjectData thay đổi
  const hasChanges = () => {
    // console.log("data", data);
    // console.log("data ban đầu", initialData);
    return (
      Title !== initialData.title ||
      Owner !== initialData.owner ||
      description !== initialData.description ||
      SelectedCampaign?.label !== initialData.campaignTitle ||
      duration !== initialData.duration ||
      startDate !== initialData.startDate ||
      endDate !== initialData.endDate ||
      address !== initialData.address ||
      limitedMember !== initialData.limitedMember ||
      SelectedStatus?.label !==
        (initialData.status !== undefined
          ? statusLabels[initialData.status]
          : "")
    );
  };
  const handleOnchange = () => {
    console.log("Data to updtae", data);
    console.log("data ban đầu", initialData);
    // console.log("status", ProjectData?.status);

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
                      options={fakeCampaigns}
                      onChange={setSelectedCampaign}
                      selected={SelectedCampaign?.label}
                      placeHolder="Choose campaign"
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
