import "./ProjectDetails.scss";
import Button from "../../../Components/Button/Button";

const ProjectDetails = () => {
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
                        <div className="logo"><img src="" alt="Logo" /></div>
                    </div>
                    <Button onClick={handleApply} label="Apply" className="apply-button" />
                </div>

                {/* Thông tin dự án */}
                <div className="details">
                    <h3 className="project-name">Name project</h3>
                    <p><strong>Owner:</strong></p>
                    <div className="row">
                        <p><strong>Duration:</strong><span className="space"></span>
                            <strong>Address:</strong></p>
                    </div>
                    <div className="row">
                        <p><strong>Start date:</strong><span className="space"></span>
                            <strong>End date:</strong></p>
                    </div>
                    <div className="row">
                        <p><strong>Limited member:</strong><span className="space"></span>
                            <strong>Campaign:</strong></p>
                    </div>
                    <p><strong>Description:</strong></p>
                </div>
            </div>
        </section>
    );
};

export default ProjectDetails;
