import "./ProjectDetails.scss";
import Button from "../../../../Components/Button/Button";
import { useLocation, useParams } from "react-router-dom";
import useOneProjectData from "../../../AdminScreen/ProjectManagement/data/DataProject";
import imgDefaul from "../../img/Group 2411.svg";
import { useAppDispatch, useAppSelector } from "../../../../store";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import { apiService } from "../../../../AxiosConfig/apiService";
import { useEffect, useState } from "react";
import NoticeError from "../../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../../Components/Notification/SuccessAlert/NoticeSuccess";

const ProjectDetails = () => {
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
  const userId = useAppSelector((state) => state.ProfileStore.userId);
  const { project } = location.state || { project: "null" };
  const { ProjectData } = useOneProjectData(ProjectId || "");
  const [isApplying, setIsApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false); // Kiểm tra user đã apply chưa

  const applyToProject = async () => {
    if (!ProjectData?.id || !userId) {
      dispatch(
        noticeActions.setNotification("Project ID hoặc User ID không hợp lệ")
      );
      dispatch(noticeActions.setIsShowNotice(true));
      return;
    }

    // Kiểm tra trạng thái dự án trước khi gửi request
    if (ProjectData?.status !== 1) {
      // Giả sử "Inprogress" = 1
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
      return "Invalid Date"; // Không in lỗi ra console
    }
    return `${date.getDate().toString().padStart(2, "0")}/${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}/${date.getFullYear()}`;
  };

  return (
    <section className="project-details">
      {/* Thông báo thành công */}
      <div
        className={`notice-success ${isShowNoticeSuccess ? "open" : "close"}`}
      >
        <NoticeSuccess
          successNotice={success ? success : ""}
          onClose={handleCloseNotice}
          showError={isShowNoticeSuccess}
        />
      </div>

      {/* Thông báo lỗi */}
      <div className={`notice-error ${isShowNoticeError ? "open" : "close"}`}>
        <NoticeError
          errorNotice={errorMsg ? errorMsg : ""}
          onClose={handleCloseNotice}
          showError={isShowNoticeError}
        />
      </div>

      <h1 className="title">Project details</h1>
      <div className="content">
        {/* Logo + Nút hành động */}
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
          ) : hasApplied ? (
            <Button
              onClick={() => {}}
              label="Applied"
              className="applied-button"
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
