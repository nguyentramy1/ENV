import React, { useEffect, useState } from "react";
import Button from "../../../../Components/Button/Button";
import { apiResponse, nullData } from "../../../../AxiosConfig/DataType";
import { apiService } from "../../../../AxiosConfig/apiService";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import "./Form.scss";
import Input from "../../../../Components/Input/Input";
import DropDownField, {
  optionType,
} from "../../../../Components/FieldDropDown/DropDownField";
import { fixedStatusXCampaign } from "../../FixData";
import { useAppSelector } from "../../../../store";
import useOneCampaignData from "../Data/useDataCampaign";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { DatePicker } from "antd";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  id: string;
};

const FormUpdateCampaign: React.FC<Props> = ({ onClose, isOpen, id }) => {
  const { CampaignData } = useOneCampaignData(id);
  const [Title, setTexTitle] = useState(CampaignData?.title ?? "ko có");
  const [MainOwner, setTexMainOwner] = useState("");
  const [contactNumber, setTexcontactNumber] = useState("");
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [SelectedStatus, setSelectedStatus] = useState<optionType | null>(null);
  const [description, setTexDescription] = useState("");
  const dispatch = useDispatch();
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
  // Cập nhật state khi CampaignData thay đổi
  useEffect(() => {
    if (CampaignData) {
      setTexTitle(CampaignData.title || "");
      setTexMainOwner(CampaignData.mainOwner || "");
      setTexcontactNumber(CampaignData.contactNumber || "");
      // Phân tích và định dạng ngày bắt đầu từ định dạng ISO
      if (CampaignData.startDate) {
        const parsedStartDate = parseDate(CampaignData.startDate);
        if (parsedStartDate) {
          handleStartDateChange(parsedStartDate);
        } else {
          setStartDate(null);
        }
      } else {
        setStartDate(null);
      }

      // Phân tích và định dạng ngày kết thúc từ định dạng ISO
      if (CampaignData.endDate) {
        const parsedEndDate = parseDate(CampaignData.endDate);
        if (parsedEndDate) {
          handleEndDateChange(parsedEndDate);
        } else {
          setEndDate(null);
        }
      } else {
        setEndDate(null);
      }
      setSelectedStatus(
        fixedStatusXCampaign.find(
          (option) => option.value === CampaignData.status.toString()
        ) || null
      );
      setTexDescription(CampaignData.description || "");
    }
  }, [isOpen, CampaignData]);

  const handleOnchange = () => {
    UpdateCampaign();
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
    id: id,
    title: Title.trim(),
    description: description.trim(),
    mainOwner: MainOwner.trim(),
    contactNumber: contactNumber.trim(),
    projectAmount: CampaignData?.projectAmount ?? 0,
    startDate: startDate
      ? dayjs(startDate, "DD/MM/YYYY").format("YYYY-MM-DD")
      : "",
    endDate: endDate ? dayjs(endDate, "DD/MM/YYYY").format("YYYY-MM-DD") : "",
    status: statusValue || 0,
  };

  const UpdateCampaign = async () => {
    console.log("id", id);
    console.log("dta", data);
    try {
      const response = (await apiService.editCampaign(
        id,
        data
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }

      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess("Update Campaign successfully")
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
          <h1>Update Campaign</h1>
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
              {/* <div className="item">
                ID: <span>{CampaignData?.id}</span>
              </div> */}
              <div className="item">
                Project amount: <span>{CampaignData?.projectAmount}</span>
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

export default FormUpdateCampaign;
