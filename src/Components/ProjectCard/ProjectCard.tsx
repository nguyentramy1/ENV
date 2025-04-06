import React, { useState } from "react";
import "../../Views/UserScreen/All Project/My project/MyProject.scss";
import Button from "../../Components/Button/Button";
import edit from "../../Assets/Image/edit.svg";
import trash from "../../Assets/Image/trash.png";
import eye from "../../Assets/Image/eye-open.png";
import imgDefaul from "../../Views/UserScreen/img/Group 2411.svg";
import { useNavigate } from "react-router-dom";

export interface Project {
  id: string;
  title: string;
  logo: string;
  startDate?: string;
  endDate?: string;
  address?: string;
  campaignTitle?: string;
  status: number | string;
}

interface ProjectCardProps {
  project: Project;
  onEdit?: () => void;
  onDelete?: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onEdit = () => {},
  onDelete = () => {},
}) => {
  const navigate = useNavigate();
  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A"; // Trả về "N/A" nếu không có giá trị
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ:", dateString);
      return "N/A";
    }
    return date.toISOString().split("T")[0]; // Lấy định dạng yyyy-MM-dd
  };
  const displayStatus = (status: number | string) => {
    const numericStatus = Number(status);
    return numericStatus === 0
      ? "Pending"
      : numericStatus === 1
      ? "Inprogress"
      : numericStatus === 2
      ? "Completed"
      : numericStatus === 3
      ? "Rejected"
      : "Unknown";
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
      <div className="project-info">
        <h3>{project.title}</h3>
        <p>Start date: {formatDate(project.startDate) || "N/A"}</p>
        <p>End date: {formatDate(project.endDate) || "N/A"}</p>
        <p>Address: {project.address || "N/A"}</p>
        <p>Campaign: {project.campaignTitle || "N/A"}</p>
      </div>
      <div className="project-actions">
        <p className="status">
          <strong>Status: </strong> <span>{displayStatus(project.status)}</span>
        </p>
        <Button
          onClick={onEdit}
          label={<img src={edit} alt="Edit" />}
          className="btn-1"
        />
        <Button
          onClick={() => onDelete(project.id)}
          label={<img src={trash} alt="Delete" />}
          className="btn-1"
        />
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

export default ProjectCard;
