import React, { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "../../../../store";
import { apiService } from "../../../../AxiosConfig/apiService";
import "./MyProject.scss";
import Button from "../../../../Components/Button/Button";
import Input from "../../../../Components/Input/Input";
import FormAdd from "../../../AdminScreen/ProjectManagement/Form/FormAdd";
import DropDownField from "../../../../Components/FieldDropDown/DropDownField";
import { Plus } from "lucide-react";
import ReactDOM from "react-dom";
import ProjectCard from "../../../../Components/ProjectCard/ProjectCard";
import useUserProjects from "./useUserProject";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import Pagination from "../../../../Components/Pagination/Pagination";
import FormUpdate from "../../../AdminScreen/ProjectManagement/Form/FormUpdate";
import NoticeError from "../../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../../Components/Notification/SuccessAlert/NoticeSuccess";
import DeleteWarning from "../../../../Components/WarningForm/deleteWarning";

export interface Project {
  id: string;
  userId: string;
  title: string;
  logo: string;
  description: string;
  address: string;
  limitedNumber: number;
  status: string;
}

const MyProject = () => {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((state) => state.ProfileStore.userId);

  const { projects, loading, error, refetch } = useUserProjects(userId);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCampaign, setSelectedCampaign] = useState<string | undefined>(
    undefined
  );
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 8;
  const [editProject, setEditProject] = useState<Project | null>(null);

  // Trạng thái thông báo từ Redux
  const success = useAppSelector(
    (state) => state.noticeStore.notifiactionSuccess
  );
  const errorMsg = useAppSelector((state) => state.noticeStore.notifiaction);
  const isShowNoticeError = useAppSelector(
    (state) => state.noticeStore.isShowNotice
  );
  const isShowNoticeSuccess = useAppSelector(
    (state) => state.noticeStore.isShowNoticeSuccess
  );

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [currentIdToDelete, setCurrentIdToDelete] = useState<string | null>(
    null
  );

  const handleCloseNotice = () => {
    dispatch(noticeActions.setIsShowNotice(false));
    dispatch(noticeActions.setIsShowNoticeSuccess(false));
  };

  useEffect(() => {
    if (isShowNoticeError || isShowNoticeSuccess) {
      setTimeout(() => {
        handleCloseNotice();
      }, 3000);
    }
  }, [isShowNoticeError, isShowNoticeSuccess]);

  // Xử lý hiển thị modal xác nhận xóa
  const handleDeleteConfirmation = (id: string) => {
    setCurrentIdToDelete(id);
    setIsDeleteOpen(true);
  };

  const handleDeleteProject = async () => {
    if (currentIdToDelete) {
      try {
        await apiService.DeleteProject(currentIdToDelete);
        dispatch(
          noticeActions.setNotificationSuccess("Project deleted successfully!")
        );
        dispatch(noticeActions.setIsShowNoticeSuccess(true));
        refetch(); // Cập nhật danh sách sau khi xóa
      } catch (error) {
        console.error("Error deleting project:", error);
        dispatch(noticeActions.setNotification("Failed to delete project."));
        dispatch(noticeActions.setIsShowNotice(true));
      } finally {
        setIsDeleteOpen(false);
      }
    }
  };

  // Lọc danh sách project theo searchTerm
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Phân trang
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const displayedProjects = filteredProjects.slice(
    indexOfFirstProject,
    indexOfLastProject
  );

  return (
    <div className="my-projects">
      {/* Thông báo thành công */}
      <div
        className={`notice-success ${isShowNoticeSuccess ? "open" : "close"}`}
      >
        <NoticeSuccess
          successNotice={success || ""}
          onClose={handleCloseNotice}
          showError={isShowNoticeSuccess}
        />
      </div>

      {/* Thông báo lỗi */}
      <div className={`notice-error ${isShowNoticeError ? "open" : "close"}`}>
        <NoticeError
          errorNotice={errorMsg || ""}
          onClose={handleCloseNotice}
          showError={isShowNoticeError}
        />
      </div>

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
              options={useAppSelector(
                (state) => state.CampaignStore.CampaignOption
              )}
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
          <p>No projects found.</p>
        ) : (
          displayedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={() => setEditProject(project as Project)}
              onDelete={() => handleDeleteConfirmation(project.id)}
            />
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
      {editProject &&
        ReactDOM.createPortal(
          <FormUpdate
            isOpen={!!editProject}
            onClose={() => setEditProject(null)}
            idProject={editProject?.id}
          />,
          document.body
        )}
      {ReactDOM.createPortal(
        <DeleteWarning
          isOpen={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          id={currentIdToDelete ?? ""}
          refetch={refetch} // Gọi refetch sau khi xóa
          dataType="project" // Loại dữ liệu cần xóa là project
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
