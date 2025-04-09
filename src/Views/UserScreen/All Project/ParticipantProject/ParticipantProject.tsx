import React, { useState } from "react";
import { useAppSelector } from "../../../../store";
import Input from "../../../../Components/Input/Input";
import DropDownField from "../../../../Components/FieldDropDown/DropDownField";
import Pagination from "../../../../Components/Pagination/Pagination";
import ParticipantCard from "../../../../Components/ProjectCard/ParticipantCard";
import useParticipatedProjects from "./useParticipatedProjects";
import "./ParticipantProject.scss";

const ParticipantProject = () => {
  const userId = useAppSelector((state) => state.ProfileStore.userId);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCampaign, setSelectedCampaign] = useState<string | undefined>(
    undefined
  );
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 12;

  const { projects, loading, error, totalPages, refetch } =
    useParticipatedProjects(userId);

  // Lấy danh sách campaign từ Redux
  const campaignOptions = useAppSelector(
    (state) => state.CampaignStore.CampaignOption
  );

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title
      .toLowerCase()
      .startsWith(searchTerm.toLowerCase()); // Chỉ khớp với title bắt đầu bằng searchTerm
    const matchesCampaign = selectedCampaign
      ? project.campaignTitle?.toLowerCase() === selectedCampaign.toLowerCase()
      : true;
    return matchesSearch && matchesCampaign;
  });

  return (
    <div className="Participant-project">
      <div className="header-participantProject">
        <h2>Participant Project</h2>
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
                setSelectedCampaign(option ? option.label : undefined)
              }
              className="campaign"
              placeHolder="Select Campaign"
              unSelect
            />
          </div>
        </div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-500">Error loading projects.</p>
      ) : (
        <div className="Participant-list">
          {filteredProjects.map((project) => (
            <ParticipantCard key={project.id} project={project} />
          ))}
        </div>
      )}

      <Pagination
        totalData={totalPages * projectsPerPage}
        AmountDataPerPage={projectsPerPage}
        currentPageIndex={currentPage}
        onPageChange={(page) => {
          setCurrentPage(page);
          refetch(page);
        }}
        refresh={refetch}
      />
    </div>
  );
};

export default ParticipantProject;
