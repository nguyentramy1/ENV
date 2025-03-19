import "./ProjectDetails.scss";
import Button from "../../../../Components/Button/Button";
import { useParams } from "react-router-dom";
import { useLocation, useNavigate } from "react-router-dom";
import useOneProjectData from "../../../AdminScreen/ProjectManagement/data/DataProject";
import imgDefaul from "../../img/Group 2411.svg";

const ProjectDetails = () => {
  const location = useLocation();
  const { project } = location.state || { project: "null" };
  const { ProjectData } = useOneProjectData(project.id || "");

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
        {/* Logo + Apply button */}
        <div className="left-section">
          <div className="logo-container">
            <div className="logo">
              <img
                src={project.logo || imgDefaul}
                alt={project.title}
                onError={(e) => (e.currentTarget.src = imgDefaul)}
              />
            </div>
          </div>
          <Button
            onClick={() => console.log("Apply button clicked!", project)}
            label="Apply"
            className="apply-button"
          />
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
            </div>
          )}
          <div>
            <p>
              <strong>Description:</strong>
              <pre className="description-box">{ProjectData?.description}</pre>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
