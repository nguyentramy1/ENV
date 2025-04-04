import React from "react";
import "../Card/Card.scss";
import imgDefaul from "../../Views/UserScreen/img/Group 2411.svg";

interface CardProps {
  project: {
    id: string;
    title: string;
    logo: string;
    startDate: string;
    campaignTitle?: string;
    endDate: string;
    address: string;
  };
  onClick?: () => void; // Sự kiện click tùy chọn
}

const formatDate = (dateString: string | null | undefined) => {
  if (!dateString || dateString === "N/A") return "Chưa xác định";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return "Chưa xác định"; // Không log lỗi nữa
  }

  return date.toISOString().split("T")[0];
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
      <p>Campaign: {project.campaignTitle || "Không có chiến dịch"}</p>
      <p>Address: {project.address || "Không có địa chỉ"}</p>
      <p>
        StartDate: {formatDate(project.startDate)} - EndDate:{" "}
        {formatDate(project.endDate)}
      </p>
    </div>
  );
};

export default Card;
