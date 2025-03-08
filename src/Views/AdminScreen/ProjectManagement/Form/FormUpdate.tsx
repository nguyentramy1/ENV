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
import { fixedStatus, fakeCampaigns } from "../data/fakelistproject";
import { useAppSelector } from "../../../../store";
import useOneProjectData from "../data/DataProject";
type Props = {
  onClose: () => void;
  isOpen: boolean;
  idProject: string;
};

const FormUpdate: React.FC<Props> = ({ onClose, isOpen, idProject }) => {
  const { ProjectData, loading, refetch } = useOneProjectData(idProject);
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
  const fullname = useAppSelector((state) => state.ProfileStore.fullname);

  const handleOnchange = () => {
    console.log("ProjectData?.startDate", ProjectData?.startDate);
  };
  const ClosedModal = () => {
    setTitle("");
    setStartDate(null);
    setEndDate(null);
    onClose();
  };
  const data = {
    title: Title,
    logo: Title,
    description: description,
    owner: fullname,
    campaignTitle: SelectedCampaign?.label || "",
    duration: duration,
    startDate: startDate || "",
    endDate: endDate || "",
    address: address,
    limitedMember: limitedMember || 0,
    member: 1,
    status: 0,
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
              <div className="item">
                ID: <span>{idProject}</span>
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
                      value={Title === "" ? ProjectData?.title : Title}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Address<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setAddress}
                      placeHolder=""
                      value={address === "" ? ProjectData?.address : address}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Duration<span style={{ color: "red" }}>*</span>
                    </h2>
                    <Input
                      onChange={setDuration}
                      placeHolder=""
                      value={duration === "" ? ProjectData?.duration : duration}
                    />
                  </div>
                  <div className="item-input">
                    <h2>
                      Campaign<span style={{ color: "red" }}>*</span>
                    </h2>
                    <DropDownField
                      options={fakeCampaigns}
                      onChange={setSelectedCampaign}
                      selected={
                        SelectedCampaign?.label ??
                        fakeCampaigns.find(
                          (c) =>
                            c.label.toLocaleLowerCase().trim() ===
                            ProjectData?.campaignTitle
                              .toLocaleLowerCase()
                              .trim()
                        )?.label
                      }
                      placeHolder="Choose campaign"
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
                      onChange={setSelectedStatus}
                      selected={
                        SelectedStatus?.label && SelectedStatus?.label !== ""
                          ? SelectedStatus?.label
                          : statusLabels[ProjectData?.status ?? 0] // Mặc định Pending nếu không có giá trị
                      }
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
                        limitedMember !== undefined && limitedMember !== null
                          ? limitedMember.toString()
                          : ProjectData?.limitedMember.toString()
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
                      value={
                        startDate ??
                        (ProjectData?.startDate
                          ? formatDate(ProjectData?.startDate)?.toString()
                          : "")
                      }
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
                      value={
                        endDate ??
                        (ProjectData?.endDate
                          ? formatDate(ProjectData?.endDate)?.toString()
                          : "")
                      }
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
                    value={
                      description === ""
                        ? ProjectData?.description
                        : description
                    }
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
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormUpdate;
