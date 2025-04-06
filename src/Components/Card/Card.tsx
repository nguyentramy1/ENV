import React, { useState } from "react";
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
  onClick?: () => void;
}

const getDriveThumbnail = (logo?: string) => {
  if (!logo) return "https://via.placeholder.com/200";
  if (logo.includes("drive.google.com")) {
    const id = logo.match(/id=([^&]+)/)?.[1];
    return id
      ? `https://drive.google.com/thumbnail?id=${id}`
      : "https://via.placeholder.com/200";
  }
  return logo;
};

const formatDate = (dateString: string | null | undefined) => {
  if (!dateString || dateString === "N/A") return "Chưa xác định";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return "Chưa xác định";
  }

  return date.toISOString().split("T")[0];
};

const Card: React.FC<CardProps> = ({ project, onClick }) => {
  const [logoError, setLogoError] = useState(false);
  const thumbnailUrl = getDriveThumbnail(project.logo);

  return (
    <div className="card" onClick={onClick} style={{ cursor: "pointer" }}>
      <div className="image-placeholder">
        {logoError ? (
          <img src={imgDefaul} alt={project.title} />
        ) : (
          <img
            src={thumbnailUrl}
            alt={project.title}
            onError={() => setLogoError(true)}
          />
        )}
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
