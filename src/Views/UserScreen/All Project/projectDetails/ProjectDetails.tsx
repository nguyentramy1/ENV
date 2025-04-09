import "./ProjectDetails.scss";
import Button from "../../../../Components/Button/Button";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import useOneProjectData from "../../../AdminScreen/ProjectManagement/data/DataProject";
import imgDefaul from "../../../../Assets/Image/Image-Bg.svg";
import { useAppDispatch, useAppSelector } from "../../../../store";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import { apiService } from "../../../../AxiosConfig/apiService";
import { useEffect, useState } from "react";
import NoticeError from "../../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../../Components/Notification/SuccessAlert/NoticeSuccess";
import FormUpdate from "../../../AdminScreen/ProjectManagement/Form/FormUpdate";
import ReactDOM from "react-dom";
import DeleteWarning from "../../../../Components/WarningForm/deleteWarning"; // Import DeleteWarning
import FormAddReport from "../../../AdminScreen/ProjectManagement/Form/FormAddReport";
import ListMember from "../../../AdminScreen/ProjectManagement/ListMember";
import { CurrentProjectInforActions } from "../../../../Reduxs/CurrenlyProjectInfor/InforCurrentProjectSlice";
import { searchAction } from "../../../../Reduxs/FilterTable/SearchSlice";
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

const ProjectDetails = () => {
  const navigate = useNavigate(); // Khởi tạo useNavigate
  const dispatch = useAppDispatch();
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

  const location = useLocation();
  const { ProjectId } = useParams();
  const id = useAppSelector((state) => state.CurrentProjectInforStore.id);
  const userId = useAppSelector((state) => state.ProfileStore.userId);
  const { project } = location.state || { project: "null" };
  const { ProjectData, refetch } = useOneProjectData(ProjectId || "");
  const [isApplying, setIsApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false); // Kiểm tra user đã apply chưa
  const [editProject, setEditProject] = useState<Project | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isAddReportOpen, setIsAddReportOpen] = useState(false); // Quản lý trạng thái mở modal
  //lưu dữ liệu vào redux

  useEffect(() => {
    if (ProjectData) {
      console.log("idpj", ProjectData.id);
      dispatch(CurrentProjectInforActions.setId(ProjectData.id));
      dispatch(CurrentProjectInforActions.setName(ProjectData.title));
      dispatch(CurrentProjectInforActions.setOwner(ProjectData.userId));
    }
  }, [ProjectData]);

  // Hàm xử lý khi nhấn nút "Add Result"
  const handleAddResultClick = () => {
    setIsAddReportOpen(true); // Mở modal
  };

  // Hàm đóng modal
  const closeAddReportModal = () => {
    setIsAddReportOpen(false); // Đóng modal
  };

  // Trạng thái modal xóa
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [currentIdToDelete, setCurrentIdToDelete] = useState<string | null>(
    null
  );

  const applyToProject = async () => {
    if (!ProjectData?.id || !userId) {
      dispatch(
        noticeActions.setNotification("Project ID hoặc User ID không hợp lệ")
      );
      dispatch(noticeActions.setIsShowNotice(true));
      return;
    }

    if (ProjectData?.status !== 1) {
      dispatch(
        noticeActions.setNotification(
          "Only in-progress projects can be applied"
        )
      );
      dispatch(noticeActions.setIsShowNotice(true));
      return;
    }

    setIsApplying(true);
    try {
      await apiService.applyToProject(ProjectData.id, userId);
      dispatch(noticeActions.setNotificationSuccess("Apply thành công!"));
      dispatch(noticeActions.setIsShowNoticeSuccess(true));
      setHasApplied(true);
    } catch (error: any) {
      console.error("Lỗi khi apply:", error.response?.data || error);
      const errorMessage = error.response?.data || "Có lỗi xảy ra khi apply.";
      dispatch(noticeActions.setNotification(errorMessage));
      dispatch(noticeActions.setIsShowNotice(true));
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return "Invalid Date";
    }
    return `${date.getDate().toString().padStart(2, "0")}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}/${date.getFullYear()}`;
  };

  // Hàm xử lý khi nhấn nút Delete
  const handleDeleteConfirmation = (id: string) => {
    setCurrentIdToDelete(id);
    setIsDeleteOpen(true);
  };
  //fetchdata
  const [fetched, setFetched] = useState(false);
  const needToFetch = () => {
    if (isShowNoticeSuccess === true) {
      setFetched((e) => !e);
    }
  };
  useEffect(() => {
    if (fetched) {
      dispatch(searchAction.setCurrentPageIndexST(1));
      refetch();
      setFetched(false); // Reset after fetching
    }
  }, [fetched]);
  useEffect(() => {
    needToFetch();
    setTimeout(() => {
      dispatch(noticeActions.setNotification(null));
      dispatch(noticeActions.setIsShowNotice(false));
      dispatch(noticeActions.setNotificationSuccess(null));
      dispatch(noticeActions.setIsShowNoticeSuccess(false));
    }, 10000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isShowNoticeError, isShowNoticeSuccess]);

  // Xử lý thông báo
  useEffect(() => {
    if (isShowNoticeError || isShowNoticeSuccess) {
      setTimeout(() => {
        handleCloseNotice();
      }, 3000);
    }
  }, [isShowNoticeError, isShowNoticeSuccess]);

  return (
    <section className="project-details">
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

      <h1 className="pageD-title">Project details</h1>
      <div className="content-details">
        <div className="left-sectiona">
          <div className="logo-container">
            <div className="logo">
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
          </div>

          {ProjectData?.userId === userId ? (
            <div className="project-actions">
              <Button
                onClick={() => setEditProject(project as Project)}
                label="Update"
                className="edit-button"
              />
              <Button
                onClick={() => handleDeleteConfirmation(ProjectData.id)}
                label="Delete"
                className="delete-button"
              />
              <Button
                onClick={handleAddResultClick}
                label="Add Result"
                className="addResult-button"
              />
            </div>
          ) : ProjectData?.applicationStatus != 0 ? (
            <Button
              onClick={() => {}}
              label={
                ProjectData?.applicationStatus == 1
                  ? "Applied"
                  : ProjectData?.applicationStatus == 2
                  ? "Joined"
                  : "Reject"
              }
              className="applied-button"
              data-label={
                ProjectData?.applicationStatus == 1
                  ? "Applied"
                  : ProjectData?.applicationStatus == 2
                  ? "Joined"
                  : "Reject"
              }
              dis={true}
            />
          ) : (
            <Button
              onClick={applyToProject}
              label={isApplying ? "Applying..." : "Apply"}
              className="button"
              dis={isApplying || ProjectData?.status !== 1}
            />
          )}
        </div>

        <div className="details">
          <h3 className="project-title">{ProjectData?.title}</h3>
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
      {ProjectData?.userId === userId && (
        <div className="listmember">
          <ListMember needNotification={false} />
        </div>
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
          refetch={() => window.location.reload()} // Reload lại trang sau khi xóa
          dataType="project"
        />,
        document.body
      )}
      {/* Hiển thị modal Add Report */}
      <FormAddReport
        onClose={closeAddReportModal}
        isOpen={isAddReportOpen} // Truyền trạng thái mở modal
        refetch={() => window.location.reload()} // Làm mới dữ liệu sau khi thêm kết quả
        projectId={id} // Truyền ID của dự án
      />
    </section>
  );
};

export default ProjectDetails;
