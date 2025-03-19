import React, { useState } from "react";
import "./MyProject.scss";
import Button from "../../../Components/Button/Button";
import edit from "../../../Assets/Image/edit.svg";
import trash from "../../../Assets/Image/trash.png";
import eye from "../../../Assets/Image/eye-open.png";
import Input from "../../../Components/Input/Input";
import FormAdd from "../../AdminScreen/ProjectManagement/Form/FormAdd";
import DropDownField from "../../../Components/FieldDropDown/DropDownField";
import { Plus, FileText } from "lucide-react";
import ReactDOM from "react-dom";

const projects = [
  { id: 1, name: "Project 1", status: "Approved" },
  { id: 2, name: "Project 2", status: "Approved" },
  { id: 3, name: "Project 3", status: "Pending" },
];
const campaignOptions = [
  { value: "Campaign 1", label: "Campaign 1" },
  { value: "Campaign 2", label: "Campaign 2" },
  { value: "Campaign 3", label: "Campaign 3" },
];

const MyProject = () => {
  const [refetch] = useState(() => () => {});
  const [selectedCampaign, setSelectedCampaign] = useState<string | undefined>(
    undefined
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleCloseModal = () => {
    setIsOpen(false);
  };
  const handleOpenAdd = () => {
    setIsOpen(true);
  };

  return (
    <div className="my-projects">
      <div className="header-myProject">
        <h2>All my projects</h2>
        <div className="search-filter">
          <div className="search-bar">
            <Input placeHolder="Search" type="text" />
          </div>

          {/* Bộ lọc ngày */}
          <div className="filters">
            <DropDownField
              options={campaignOptions}
              selected={selectedCampaign}
              onChange={(option) =>
                setSelectedCampaign(option ? option.value : undefined)
              }
              className="campaign"
              placeHolder="Select Campaign"
              unSelect
            />
          </div>
          <Button
            label={
              <div className="icon-add" title="Add project">
                <Plus size={18} color="white" />
                <strong>New project</strong>
              </div>
            }
            onClick={handleOpenAdd}
            className="new-project-btn"
          />
        </div>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="image-placeholder">
              <img src="" alt="logo" />
            </div>
            <div className="project-info">
              <h3>Name project</h3>
              <p>Start date: </p>
              <p>End date: </p>
              <p>Address: </p>
              <p>Campaign: </p>
            </div>
            <div className="project-actions">
              <p className="status">
                <strong>Status: </strong> <span>{project.status}</span>
              </p>
              <Button
                onClick={() => console.log("Edit")}
                label={
                  <div title="Edit">
                    <img src={edit} alt="Edit" />
                  </div>
                }
                className="btn-1"
              />
              <Button
                onClick={() => console.log("Delete")}
                label={
                  <div title="Delete">
                    <img src={trash} alt="Delete" />
                  </div>
                }
                className="btn-1"
              />
              <Button
                onClick={() => console.log("View")}
                label={
                  <div title="View">
                    <img src={eye} alt="View" />
                  </div>
                }
                className="btn-1"
              />
            </div>
          </div>
        ))}
      </div>
      {ReactDOM.createPortal(
        <FormAdd
          isOpen={isOpen}
          onClose={handleCloseModal}
          refetch={refetch}
        />,
        document.body
      )}
    </div>
  );
};

export default MyProject;
