import React, { ReactNode } from "react";
import "./Button.scss";

type ButtonProps = {
  onClick: () => void;
  label: ReactNode | React.JSX.Element;
  dis?: boolean;
  className?: string;
  [key: string]: any; // Thêm để hỗ trợ các thuộc tính tùy chỉnh như data-label
};

const Button: React.FC<ButtonProps> = ({
  onClick,
  label,
  dis,
  className,
  ...props
}) => {
  return (
    <button
      className={`custom-btn ${className ? className : ""}`}
      onClick={onClick}
      disabled={dis}
      {...props} // Truyền tất cả các thuộc tính còn lại, bao gồm data-label
    >
      <div className="label">{label}</div>
    </button>
  );
};

export default Button;
