import React, { useState } from "react";
import Button from "../../../../Components/Button/Button";
import "./Form.scss";
import Input from "../../../../Components/Input/Input";
type Props = {
  onClose: () => void;
  isOpen: boolean;
  onSave: (reason: string) => void; // Thêm prop nhận callback từ parent
};

const FormReason: React.FC<Props> = ({ onClose, isOpen, onSave }) => {
  const [Reason, setTexReason] = useState("");

  const ClosedModal = () => {
    setTexReason("");
    onClose();
  };

  const handleSave = () => {
    onSave(Reason.trim()); // Gửi giá trị Reason ra ngoài
    ClosedModal();
  };

  return (
    <div className="Noti">
      <div
        className={`overlay ${isOpen ? "open" : "close"}`}
        onClick={ClosedModal}
      >
        <div
          className={`modal-reason ${isOpen ? "open" : "close"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <h1>Reject Reason</h1>
          <div className="form-container">
            <div className="form-reason">
              <Input
                as="textarea"
                onChange={setTexReason}
                placeHolder=""
                value={Reason}
              />
            </div>
            <div className="form-btn">
              <Button
                label="Cancel"
                onClick={ClosedModal}
                className="btn-exit"
              />
              <Button
                label="Save"
                onClick={handleSave}
                className="btn-delete"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormReason;
