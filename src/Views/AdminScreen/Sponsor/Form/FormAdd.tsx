import React, { useState } from "react";
import Button from "../../../../Components/Button/Button";
import { apiResponse, nullData } from "../../../../AxiosConfig/DataType";
import { apiService } from "../../../../AxiosConfig/apiService";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
// import "./Form.scss";
import Input from "../../../../Components/Input/Input";
import DropDownField, {
  optionType,
} from "../../../../Components/FieldDropDown/DropDownField";
import { fixedStatusXCampaign } from "../../FixData";
import { useAppSelector } from "../../../../store";
import { Select } from "antd";
import { OptionType } from "dayjs";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  refetch: () => void;
};
// Định nghĩa interface cho Option
interface Option {
  value: number;
  label: string;
}

const FormAddSponsor: React.FC<Props> = ({ onClose, isOpen, refetch }) => {
  const [Name, setName] = useState<string>("");
  const [Address, setAddress] = useState("");
  const [Contact, setContact] = useState("");
  const [Note, setNote] = useState("");
  const [SelectedContributeType, setSelectedContributeType] =
    useState<Option | null>(null);

  // const setNameText = (e: string) => {
  //   const regex = /^[0-9]*$/; // Chỉ cho phép nhập số (0-9)
  //   if (regex.test(e)) {
  //     setName(e === "" ? null : Number(e));
  //   }
  // };
  const dispatch = useDispatch(); // Sử dụng useDispatch để gọi action

  const handleOnchange = () => {
    AddSponsor();
    console.log("addSponsordta ", data);
  };
  const ClosedModal = () => {
    setName(""); // Reset Name
    setSelectedContributeType(null); // Reset selectedContributeTypeId
    onClose();
  };
  const contributeOptions: Option[] = [
    { value: 0, label: "cash" },
    { value: 1, label: "item" },
    { value: 2, label: "service" },
  ];
  const data = {
    name: Name,
    contactInfo: Contact,
    address: Address,
    contributeType: SelectedContributeType?.value ?? 0,
    notes: Note,
  };

  const AddSponsor = async () => {
    setTokenHeader(sessionStorage.getItem("token"));

    try {
      console.log("addSponsordta ", data);
      const response = (await apiService.addSponsor(
        data
      )) as unknown as apiResponse<nullData>;
      if (!response) {
        throw new Error("Network response was not ok");
      }

      // Gọi action để hiển thị thông báo
      dispatch(
        noticeActions.setNotificationSuccess("Add Sponsor successfully")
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

  return (
    <div className="Add-Expense">
      <div
        className={`overlay ${isOpen ? "open" : "close"}`}
        onClick={ClosedModal}
      >
        <div
          className={`modal ${isOpen ? "open" : "close"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <h1>Add Sponsor</h1>
          <div className="form-container">
            <div className="form-input">
              <div className="input-colum">
                <div className="item-input">
                  <h2>
                    Contribute Type<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Select
                    value={SelectedContributeType}
                    style={{ width: "300px" }}
                    onChange={setSelectedContributeType}
                    options={contributeOptions}
                  />
                </div>
                <div className="item-input">
                  <h2>
                    Name<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={(e) => setName(e)}
                    placeHolder=""
                    value={Name !== null ? Name.toString() : ""}
                  />
                </div>
                <div className="item-input">
                  <h2>
                    Address<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={(e) => setAddress(e)}
                    placeHolder=""
                    value={Address !== null ? Address.toString() : ""}
                  />
                </div>
                <div className="item-input">
                  <h2>
                    Contact<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={(e) => setContact(e)}
                    placeHolder=""
                    value={Contact !== null ? Contact.toString() : ""}
                  />
                </div>
                <div className="item-input">
                  <h2>
                    Note<span style={{ color: "red" }}>*</span>
                  </h2>
                  <Input
                    onChange={(e) => setNote(e)}
                    placeHolder=""
                    value={Note !== null ? Note.toString() : ""}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-btn">
            <Button label="Cancel" onClick={ClosedModal} className="btn-exit" />
            <Button
              label="Add"
              onClick={handleOnchange}
              className="btn-delete"
              dis={!SelectedContributeType || !Name}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormAddSponsor;
