import "./ProjectDetails.scss";
import Button from "../../../../Components/Button/Button";
import { useLocation } from "react-router-dom";
import useOneProjectData from "../../../AdminScreen/ProjectManagement/data/DataProject";
import imgDefaul from "../../img/Group 2411.svg";
import { useAppSelector } from "../../../../store";
import { apiService } from "../../../../AxiosConfig/apiService";
import { useState } from "react";

const ProjectDetails = () => {
  const location = useLocation();
  const userId = useAppSelector((state) => state.ProfileStore.userId);
  const { project } = location.state || { project: "null" };
  const { ProjectData } = useOneProjectData(project.id || "");
  const [isApplying, setIsApplying] = useState(false);
  const applyToProject = async () => {
    if (!ProjectData?.id || !userId) {
      console.error("Project ID hoặc User ID không hợp lệ");
      return;
    }

    setIsApplying(true);
    try {
      await apiService.applyToProject(ProjectData.id, userId);
      alert("Apply thành công!");
    } catch (error: any) {
      console.error("Apply thất bại:", error.response?.data || error.message);
      alert(
        error.response?.data?.message || "Apply thất bại, vui lòng thử lại!"
      );
    } finally {
      setIsApplying(false);
    }
  };
  const displayStatus = (status: number) => {
    return status === 0
      ? "Pending"
      : status === 1
      ? "Inprogress"
      : status === 2
      ? "Completed"
      : status === 3
      ? "Rejected"
      : "Unknown";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      console.error("Ngày không hợp lệ:", dateString);
      return "Invalid Date";
    }
    return `${date.getDate().toString().padStart(2, "0")}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}/${date.getFullYear()}`;
  };

  return (
    <section className="project-details">
      <h1 className="title">Project details</h1>
      <div className="content">
        {/* Logo + Nút hành động */}
        <div className="left-sectiona">
          <div className="logo-container">
            <div className="logo">
              <img
                src={project.logo || imgDefaul}
                alt={project.title}
                onError={(e) => (e.currentTarget.src = imgDefaul)}
              />
            </div>
          </div>

          {/* Nếu user là chủ sở hữu, hiển thị nút quản lý */}
          {ProjectData?.userId === userId ? (
            <div className="project-actions">
              <Button
                onClick={() => console.log("Edit Project", ProjectData.id)}
                label="Update"
                className="edit-button"
              />
              <Button
                onClick={() => console.log("Delete Project", ProjectData.id)}
                label="Delete"
                className="delete-button"
              />
              <Button
                onClick={() => console.log("Add Result", ProjectData.id)}
                label="Add Result"
                className="addResult-button"
              />
            </div>
          ) : (
            <Button
              onClick={applyToProject}
              label={isApplying ? "Applying..." : "Apply"}
              className="button"
              dis={isApplying}
            />
          )}
        </div>

        {/* Thông tin dự án */}
        <div className="details">
          <h3 className="project-name">{ProjectData?.title}</h3>
          {ProjectData?.owner && (
            <p>
              <strong>Owner: {ProjectData?.owner}</strong>
            </p>
          )}
          <div className="row">
            <div className="column">
              <strong>Duration: {ProjectData?.duration}</strong>
            </div>
            <div className="column">
              <strong>Address: {ProjectData?.address}</strong>
            </div>
          </div>
          <div className="row">
            <div className="column">
              <strong>
                Start date: {formatDate(ProjectData?.startDate || "")}
              </strong>
            </div>
            <div className="column">
              <strong>
                End date: {formatDate(ProjectData?.endDate || "")}
              </strong>
            </div>
          </div>
          {ProjectData?.limitedMember !== undefined && (
            <div className="row">
              <div className="column">
                <strong>Limited members: {ProjectData?.limitedMember}</strong>
              </div>
              <div className="column">
                <strong>Status: {displayStatus(ProjectData?.status)}</strong>
              </div>
            </div>
          )}
          <div className="row">
            <div className="column">
              <strong>CampaignTitle: {ProjectData?.campaignTitle}</strong>
            </div>
          </div>

          <div>
            <div className="des">
              <strong>Description:</strong>
              <pre className="description-box">{ProjectData?.description}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
