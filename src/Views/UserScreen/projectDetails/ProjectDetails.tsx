import "./ProjectDetails.scss";
import Button from "../../../Components/Button/Button";
import { useParams } from "react-router-dom";
import { fakeData } from "../../AdminScreen/ProjectManagement/fakedata/fakelistproject";

const ProjectDetails = () => {
    const { ProjectId } = useParams();
    const project = fakeData.find((p) => p.Id === ProjectId);

    if (!project) {
        return <h2>Project not found</h2>;
    }
    const handleApply = () => {
        console.log("Apply button clicked!");
    };

    return (
        <section className="project-details">
            <h1 className="title">Project details</h1>
            <div className="content">
                {/* Logo + Apply button */}
                <div className="left-section">
                    <div className="logo-container">
                        <div className="logo">
                            <img src={project.Logo} alt="Logo" />
                        </div>
                    </div>
                    <Button
                        onClick={handleApply}
                        label="Apply"
                        className="apply-button"
                    />
                </div>

                {/* Thông tin dự án */}
                <div className="details">
                    <h3 className="project-name">{project.Title}</h3>
                    <p>
                        <strong>Owner:{project.UserId}</strong>
                    </p>
                    <div className="row">
                        <div className="column">
                            <strong>Duration:</strong>
                        </div>
                        <div className="column">
                            <strong>Address: {project.Address}</strong>
                        </div>
                    </div>
                    <div className="row">
                        <div className="column">
                            <strong>Start date: {project.StartDate}</strong>
                        </div>
                        <div className="column">
                            <strong>End date: {project.EndDate}</strong>
                        </div>
                    </div>
                    <div className="row">
                        <div className="column">
                            <strong>Limited member: {project.limitedNumber}</strong>
                        </div>
                        <div className="column">
                            <strong>Campaign: {project.Campaign}</strong>
                        </div>
                    </div>
                    <p>
                        <strong>Description: {project.Description}</strong>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ProjectDetails;
