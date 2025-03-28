import React from "react";
import "./NoticeError.scss";
import { CircleX } from "lucide-react";

type prop = {
  errorNotice: string;
  showError: boolean;
  onClose: () => void;
};

const NoticeError: React.FC<prop> = ({ errorNotice, showError, onClose }) => {
  return (
    <div className={`error ${showError ? "open" : "close"}`}>
      <div className="error__icon">
        <CircleX size={24} color="white" />
      </div>
      <div className="error__title">{errorNotice}</div>
      <div className="error__close" onClick={onClose}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          viewBox="0 0 20 20"
          height="20"
        >
          <path
            fill="#393a37"
            d="m15.8333 5.34166-1.175-1.175-4.6583 4.65834-4.65833-4.65834-1.175 1.175 4.65833 4.65834-4.65833 4.6583 1.175 1.175 4.65833-4.6583 4.6583 4.6583 1.175-1.175-4.6583-4.6583z"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default NoticeError;
