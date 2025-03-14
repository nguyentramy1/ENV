import React from "react";
import "../Card/Card.scss";
import imgDefaul from "../../Views/UserScreen/img/Group 2411.svg";

interface CardProps {
  project: {
    id: string;
    title: string;
    logo: string;
    startDate: string;
    endDate: string;
    address: string;
  };
  onClick?: () => void; // Sự kiện click tùy chọn
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    console.error("Ngày không hợp lệ:", dateString);
    return null;
  }
  return date.toISOString().split("T")[0]; // Cắt phần thời gian, chỉ lấy "yyyy-MM-dd"
};

const Card: React.FC<CardProps> = ({ project, onClick }) => {
  return (
    <div className="card" onClick={onClick} style={{ cursor: "pointer" }}>
      <div className="image-placeholder">
        <img
          src={project.logo || imgDefaul}
          alt={project.title}
          onError={(e) => (e.currentTarget.src = imgDefaul)} // Nếu lỗi, thay ảnh mặc định
        />
      </div>
      <h3>{project.title || "Không có tiêu đề"}</h3>
      <p>Campaign: {"Không có chiến dịch"}</p>
      <p>Address: {project.address || "Không có địa chỉ"}</p>
      <p>
        StartDate: {formatDate(project.startDate)} - EndDate:{" "}
        {formatDate(project.endDate)}
      </p>
    </div>
  );
};

export default Card;
