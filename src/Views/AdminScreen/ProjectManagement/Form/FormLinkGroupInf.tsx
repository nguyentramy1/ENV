import React, { useState } from "react";
import Button from "../../../../Components/Button/Button";
import "./Form.scss";
import { Input } from "antd";
import { EditOutlined } from "@ant-design/icons";
import { useAppSelector } from "../../../../store";

type Props = {
  onClose: () => void;
  isOpen: boolean;
  link: string;
  ownerID: string;
};

const FormGroupLink: React.FC<Props> = ({ onClose, isOpen, ownerID, link }) => {
  const [groupLink, setGroupLink] = useState<string>(link);
  const [isEditing, setIsEditing] = useState(false);

  const IDUser = useAppSelector((state) => state.ProfileStore.userId);
  const ClosedModal = () => {
    setIsEditing(false);
    onClose();
  };
  //   console.log("link", link);
  const handleSave = () => {
    // console.log("Link mới:", groupLink);
    setIsEditing(false); // Thoát chế độ chỉnh sửa sau khi lưu
  };

  const handleEdit = () => {
    setIsEditing(true); // Kích hoạt chế độ chỉnh sửa
  };
  const handleCancel = () => {
    setIsEditing(false); // Kích hoạt chế độ chỉnh sửa
  };
  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Ngăn hành vi mặc định của liên kết
    const url = groupLink ?? link;
    console.log("đã bấm", link);
    if (link) {
      window.open(link, "_blank", "noopener,noreferrer"); // Mở liên kết trong tab mới
    }
  };

  return (
    <div className="Noti">
      <div
        className={`overlay ${isOpen ? "open" : "close"}`}
        onClick={ClosedModal}
      >
        <div
          className={`modal-link ${isOpen ? "open" : "close"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <h1>Group Link</h1>
          <div className="form-container">
            <div className="form-link">
              <div className="input-container">
                {isEditing ? (
                  <Input
                    value={groupLink ?? link}
                    onChange={(e) => setGroupLink(e.target.value)}
                    placeholder="Enter group link"
                  />
                ) : (
                  // <a
                  //   href={groupLink ?? link}
                  //   target="_blank"
                  //   rel="noopener noreferrer"
                  //   className="link-display"
                  // >
                  //   {groupLink || link || "Null"}
                  // </a>
                  <span
                    onClick={handleLinkClick}
                    className="link-display"
                    style={{ cursor: "pointer", color: "#1890ff" }} // Tùy chỉnh giao diện giống liên kết
                  >
                    {groupLink || link || "Null"}
                  </span>
                )}
                {IDUser === ownerID && !isEditing && (
                  <EditOutlined className="edit-icon" onClick={handleEdit} />
                )}
              </div>
            </div>
            {isEditing && IDUser === ownerID && (
              <div className="form-btn">
                <Button
                  label="Cancel"
                  onClick={handleCancel}
                  className="btn-exit"
                />
                <Button
                  label="Save"
                  onClick={handleSave}
                  className="btn-delete"
                />
              </div>
            )}
            {!isEditing && (
              <div className="form-btn">
                <Button label="Ok" onClick={ClosedModal} className="btn-ok" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormGroupLink;
