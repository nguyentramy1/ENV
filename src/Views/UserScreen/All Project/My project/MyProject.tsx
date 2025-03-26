import React, { useState } from "react";
import { useSelector } from "react-redux"; // Nếu dùng Redux
import "./MyProject.scss";
import Button from "../../../../Components/Button/Button";
import Input from "../../../../Components/Input/Input";
import FormAdd from "../../../AdminScreen/ProjectManagement/Form/FormAdd";
import DropDownField from "../../../../Components/FieldDropDown/DropDownField";
import { Plus } from "lucide-react";
import ReactDOM from "react-dom";
import ProjectCard from "../../../../Components/ProjectCard/ProjectCard";
import useUserProjects from "./useUserProject";
import { useAppSelector } from "../../../../store";
import Pagination from "../../../../Components/Pagination/Pagination";

const MyProject = () => {
  const userId = useAppSelector((state) => state.ProfileStore.userId);
  console.log("UserId from Redux:", userId); // Kiểm tra giá trị userId
  const campaignOptions = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );
  console.log("UserId from Redux:", campaignOptions);
  const { projects, loading, error, refetch } = useUserProjects(userId);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCampaign, setSelectedCampaign] = useState<string | undefined>(
    undefined
  );
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 8;

  // Lọc danh sách project theo searchTerm
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Tính toán dữ liệu phân trang
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const displayedProjects = filteredProjects.slice(
    indexOfFirstProject,
    indexOfLastProject
  );

  return (
    <div className="my-projects">
      <div className="header-myProject">
        <h2>All my projects</h2>
        <div className="search-filter">
          <div className="search-bar">
            <Input
              placeHolder="Search"
              value={searchTerm}
              onChange={setSearchTerm}
              type="text"
            />
          </div>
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
            onClick={() => setIsOpen(true)}
            className="new-project-btn"
          />
        </div>
      </div>

      <div className="project-list">
        {loading ? (
          <p>Loading projects...</p>
        ) : error ? (
          <p>{error}</p>
        ) : projects.length === 0 ? (
          <p>Không có dự án nào.</p>
        ) : (
          displayedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        )}
      </div>

      {ReactDOM.createPortal(
        <FormAdd
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          refetch={refetch}
        />,
        document.body
      )}
      <Pagination
        totalData={filteredProjects.length}
        AmountDataPerPage={projectsPerPage}
        currentPageIndex={currentPage}
        onPageChange={(page) => setCurrentPage(page)}
        refresh={refetch}
      />
    </div>
  );
};

export default MyProject;
