import React, { useState } from "react";
import Button from "../../Components/Button/Button";
import eye from "../../Assets/Image/eye-open.png";
import imgDefault from "../../Views/UserScreen/img/Group 2411.svg";
import { useNavigate } from "react-router-dom";
import "./ParticipantCard.scss";

export interface Project {
  id: string;
  title: string;
  logo?: string;
  startDate?: string;
  endDate?: string;
  address?: string;
  campaignTitle?: string;
  status: number | string;
}

interface ParticipantCardProps {
  project: Project;
}

const ParticipantCard: React.FC<ParticipantCardProps> = ({ project }) => {
  const navigate = useNavigate();

  // Hàm định dạng ngày (yyyy-MM-dd)
  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? "N/A" : date.toISOString().split("T")[0];
  };

  // Chuyển đổi trạng thái thành chuỗi dễ đọc
  const displayStatus = (status: number | string) => {
    const numericStatus = Number(status);
    switch (numericStatus) {
      case 0:
        return "Pending";
      case 1:
        return "In Progress";
      case 2:
        return "Completed";
      case 3:
        return "Rejected";
      default:
        return "Unknown";
    }
  };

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

  const [logoError, setLogoError] = useState(false);
  const thumbnailUrl = getDriveThumbnail(project.logo);

  return (
    <div className="project-card">
      {/* Hình ảnh dự án */}
      <div className="image-placeholder">
        {logoError ? (
          <img src={imgDefault} alt={project.title} />
        ) : (
          <img
            src={thumbnailUrl}
            alt={project.title}
            onError={() => setLogoError(true)}
          />
        )}
      </div>

      {/* Thông tin dự án */}
      <div className="project-info">
        <h3>{project.title}</h3>
        <p>
          <strong>Start date:</strong> {formatDate(project.startDate)}
        </p>
        <p>
          <strong>End date:</strong> {formatDate(project.endDate)}
        </p>
        <p>
          <strong>Address:</strong> {project.address || "N/A"}
        </p>
        <p>
          <strong>Campaign:</strong> {project.campaignTitle || "N/A"}
        </p>
      </div>

      {/* Hành động & Trạng thái */}
      <div className="project-actions">
        <p className="status">
          <strong>Status:</strong> <span>{displayStatus(project.status)}</span>
        </p>
        <Button
          onClick={() =>
            navigate(`/ProjectDetails/${project.id}`, { state: { project } })
          }
          label={<img src={eye} alt="View" />}
          className="btn-1"
        />
      </div>
    </div>
  );
};

export default ParticipantCard;
