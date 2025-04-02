import { ArrowLeftCircle, Edit, Plus, Trash, Trash2 } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ProjectReport.scss";
import { Image } from "antd";
import useUserProfile from "../../UserScreen/Profile/UseProfile/useUserProfile";
import { useEffect, useState } from "react";
import { CurrentProjectInforActions } from "../../../Reduxs/CurrenlyProjectInfor/InforCurrentProjectSlice";
import { useAppDispatch, useAppSelector } from "../../../store";
import useProjectMediaData from "./data/useProjectMediaData";
import Button from "../../../Components/Button/Button";
import ReactDOM from "react-dom";
import FormAddReport from "./Form/FormAddReport";
import NoticeError from "../../../Components/Notification/ErrorAlert/NoticeError";
import NoticeSuccess from "../../../Components/Notification/SuccessAlert/NoticeSuccess";
import { noticeActions } from "../../../Reduxs/Notification/Notification";
import { searchAction } from "../../../Reduxs/FilterTable/SearchSlice";
import FormUpdateReport from "./Form/FormUpdateReport";
import DeleteWarning from "../../../Components/WarningForm/deleteWarning";

const ProjectReport = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const loading = useAppSelector((state) => state.loadingStore.isLoading);
  const handleBackPage = () => {
    navigate(`/List-project/`);
  };

  // Hàm lấy dữ liệu từ sessionStorage
  const getProjectInfoFromSessionStorage = () => {
    try {
      const serializedState = sessionStorage.getItem("currentProjectInfo");
      if (serializedState === null) {
        return null; // Không có dữ liệu
      }
      return JSON.parse(serializedState); // Chuyển chuỗi JSON về object
    } catch (e) {
      console.error("Lỗi khi lấy dữ liệu từ sessionStorage:", e);
      return null;
    }
  };

  // Khôi phục dữ liệu từ sessionStorage khi component mount
  useEffect(() => {
    const projectInfo = getProjectInfoFromSessionStorage();
    if (projectInfo) {
      dispatch(CurrentProjectInforActions.setId(projectInfo.id));
      dispatch(CurrentProjectInforActions.setName(projectInfo.name));
      dispatch(CurrentProjectInforActions.setOwner(projectInfo.OwnerID));
      console.log("Đã khôi phục từ sessionStorage:", projectInfo);
    }
  }, [dispatch]);

  const id = useAppSelector((state) => state.CurrentProjectInforStore.id);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [IsDelete, setIsDelete] = useState<boolean>(false);
  const ownerId = useAppSelector(
    (state) => state.CurrentProjectInforStore.OwnerID
  );
  const userId = useAppSelector((state) => state.ProfileStore.userId);
  const { ProjectMediaData, refetch } = useProjectMediaData(id);

  const handleCloseModal = () => {
    setIsOpen(false);
    setIsEdit(false);
    setIsDelete(false);
  };

  const getFileUrl = (avatar?: string) => {
    if (!avatar) return "https://via.placeholder.com/200";
    if (avatar.includes("drive.google.com")) {
      const id = avatar.match(/id=([^&]+)/)?.[1];
      return id ? `https://drive.google.com/file/d/${id}/preview` : avatar;
    }
    return avatar; // Trả về link thô nếu không phải Google Drive
  };

  const isGoogleDriveLink = (file?: string) => {
    return file?.includes("drive.google.com") || false;
  };

  // console.log("ProjectMediaData", ProjectMediaData);
  // console.log("Projectmedia file", ProjectMediaData?.reportFiles);
  const error = useAppSelector((state) => state.noticeStore.notifiaction);
  const success = useAppSelector(
    (state) => state.noticeStore.notifiactionSuccess
  );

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

  return (
    <div className="ProjectReport-container">
      <div
        className={`notice-success ${isShowNoticeSuccess ? "open" : "close"}`}
      >
        <NoticeSuccess
          successNotice={success ? success : ""}
          onClose={handleCloseNotice}
          showError={isShowNoticeSuccess}
        />
      </div>
      <div className={`notice-error ${isShowNoticeError ? "open" : "close"}`}>
        <NoticeError
          errorNotice={error ? error : ""}
          onClose={handleCloseNotice}
          showError={isShowNoticeError}
        />
      </div>
      <div className="report-wrap">
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div className="back">
            <ArrowLeftCircle
              size={24}
              color="#000000"
              onClick={handleBackPage}
              style={{ cursor: "pointer" }}
            />
          </div>
          <div className="report-title">{ProjectMediaData?.reportTitle}</div>
        </div>

        <div className="btn-container">
          {userId == ownerId && !ProjectMediaData && (
            <Button
              label={
                <div className="icon-add" title="Add project">
                  <Plus size={18} color="#1cb4a2" />
                </div>
              }
              onClick={() => {
                setIsOpen(true);
              }}
              className="btn"
            />
          )}
          {userId == ownerId && (
            <Button
              label={
                <div className="icon-add" title="Edit project">
                  <Edit size={18} color="#1cb4a2" />
                </div>
              }
              onClick={() => {
                setIsEdit(true);
              }}
              className="btn"
            />
          )}
          {ProjectMediaData && (
            <Button
              label={
                <div className="icon-add" title="Edit project">
                  <Trash2 size={18} color="red" />
                </div>
              }
              onClick={() => {
                setIsDelete(true);
              }}
              className="btn"
            />
          )}
        </div>
      </div>

      <div className="report-descrip">
        <span>Description: </span>
        {ProjectMediaData?.description}
      </div>
      <div className="report-content">
        {ProjectMediaData && ProjectMediaData.reportFiles?.length > 0 ? (
          ProjectMediaData.reportFiles.map((file, index) =>
            isGoogleDriveLink(file) ? (
              <iframe
                key={index}
                src={getFileUrl(file)}
                title={`Project Report File ${index + 1}`}
                onError={(e) => console.log("Lỗi tải iframe từ:", file, e)}
              />
            ) : (
              <div key={index}>File Not Found or Invalid Format: {file}</div>
            )
          )
        ) : (
          <div className="coming-soon-container">
            <h1 className="title">This project has no reports yet.</h1>
            <p className="description">
              Detailed project report is not yet complete. The project owner is
              working hard to deliver something special – please check back
              later.
            </p>
          </div>
        )}
      </div>

      {ReactDOM.createPortal(
        <FormAddReport
          isOpen={isOpen}
          onClose={handleCloseModal}
          refetch={refetch}
          projectId={id}
        />,
        document.body
      )}
      {ReactDOM.createPortal(
        <FormUpdateReport
          isOpen={isEdit}
          onClose={handleCloseModal}
          refetch={refetch}
          id={ProjectMediaData?.id ?? ""}
        />,
        document.body
      )}
      {ReactDOM.createPortal(
        <DeleteWarning
          isOpen={IsDelete}
          onClose={handleCloseModal}
          dataType={"report"}
          id={ProjectMediaData?.id ?? ""}
          refetch={() => window.location.reload()}
        />,
        document.body
      )}
    </div>
  );
};

export default ProjectReport;
