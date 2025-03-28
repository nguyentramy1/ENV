import { ArrowLeftCircle, Edit, Plus } from "lucide-react";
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

const ProjectReport = () => {
  const dispatch = useAppDispatch();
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
  const ownerId = useAppSelector(
    (state) => state.CurrentProjectInforStore.OwnerID
  );
  //   const name = useAppSelector((state) => state.CurrentProjectInforStore.name);
  const userId = useAppSelector((state) => state.ProfileStore.userId);
  const { ProjectMediaData, loading, error, refetch } = useProjectMediaData(id);
  const handleCloseModal = () => {
    setIsOpen(false);
  };
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  const getFileUrl = (avatar?: string) => {
    if (!avatar) return "https://via.placeholder.com/200";
    if (avatar.includes("drive.google.com")) {
      const id = avatar.match(/id=([^&]+)/)?.[1];
      return id ? `https://drive.google.com/file/d/${id}/preview` : avatar;
    }
    return avatar; // Trả về link thô nếu không phải Google Drive
  };
  const isGoogleDriveLink = (File?: string) => {
    return File?.includes("drive.google.com") || false;
  };
  const FileUrl = getFileUrl(ProjectMediaData?.reportFile);
  console.log("id", id);
  console.log("Projectmedia", FileUrl);
  return (
    <div className="ProjectReport-container">
      <div className="btn-container">
        <Button
          label={
            <div className="icon-add" title="Add project">
              <Plus size={18} color="white" />
            </div>
          }
          onClick={() => {
            setIsOpen(true);
          }}
          className="btn"
        />
        <Button
          label={
            <div className="icon-add" title="Add project">
              <Edit size={18} color="white" />
            </div>
          }
          onClick={() => {}}
          className="btn"
        />
      </div>
      {isGoogleDriveLink(FileUrl) ? (
        <iframe
          width="100%"
          height="500px"
          src={FileUrl}
          title="Profile Avatar"
          onError={(e) => console.log("Lỗi tải iframe từ:", FileUrl, e)}
        />
      ) : (
        <div>File Not Found</div>
      )}

      {ReactDOM.createPortal(
        <FormAddReport
          isOpen={isOpen}
          onClose={handleCloseModal}
          refetch={refetch}
          projectId={id}
        />,
        document.body
      )}
    </div>
  );
};

export default ProjectReport;

// import { ArrowLeftCircle, Edit, Plus } from "lucide-react";
// import { useLocation, useNavigate } from "react-router-dom";
// import "./ProjectReport.scss";
// import { Image } from "antd";
// import useUserProfile from "../../UserScreen/Profile/UseProfile/useUserProfile";
// import { useEffect, useState } from "react";
// import { CurrentProjectInforActions } from "../../../Reduxs/CurrenlyProjectInfor/InforCurrentProjectSlice";
// import { useAppDispatch, useAppSelector } from "../../../store";
// import useProjectMediaData from "./data/useProjectMediaData";
// import Button from "../../../Components/Button/Button";
// import ReactDOM from "react-dom";
// import FormAddReport from "./Form/FormAddReport";

// const ProjectReport = () => {
//   const dispatch = useAppDispatch();

//   // Hàm lấy dữ liệu từ sessionStorage
//   const getProjectInfoFromSessionStorage = () => {
//     try {
//       const serializedState = sessionStorage.getItem("currentProjectInfo");
//       if (serializedState === null) {
//         return null; // Không có dữ liệu
//       }
//       return JSON.parse(serializedState); // Chuyển chuỗi JSON về object
//     } catch (e) {
//       console.error("Lỗi khi lấy dữ liệu từ sessionStorage:", e);
//       return null;
//     }
//   };

//   // Khôi phục dữ liệu từ sessionStorage khi component mount
//   useEffect(() => {
//     const projectInfo = getProjectInfoFromSessionStorage();
//     if (projectInfo) {
//       dispatch(CurrentProjectInforActions.setId(projectInfo.id));
//       dispatch(CurrentProjectInforActions.setName(projectInfo.name));
//       dispatch(CurrentProjectInforActions.setOwner(projectInfo.OwnerID));
//       console.log("Đã khôi phục từ sessionStorage:", projectInfo);
//     }
//   }, [dispatch]);

//   const id = useAppSelector((state) => state.CurrentProjectInforStore.id);
//   const [isOpen, setIsOpen] = useState<boolean>(false);
//   const ownerId = useAppSelector(
//     (state) => state.CurrentProjectInforStore.OwnerID
//   );
//   const userId = useAppSelector((state) => state.ProfileStore.userId);
//   const { ProjectMediaData, loading, error, refetch } = useProjectMediaData(id);
//   const handleCloseModal = () => {
//     setIsOpen(false);
//   };

//   if (loading) return <div>Loading...</div>;
//   if (error) return <div>Error: {error}</div>;

//   const getFileUrl = (avatar?: string) => {
//     if (!avatar) return "https://via.placeholder.com/200";
//     if (avatar.includes("drive.google.com")) {
//       const id = avatar.match(/id=([^&]+)/)?.[1];
//       return id ? `https://drive.google.com/file/d/${id}/preview` : avatar;
//     }
//     return avatar; // Trả về link thô nếu không phải Google Drive
//   };

//   const isGoogleDriveLink = (file?: string) => {
//     return file?.includes("drive.google.com") || false;
//   };

//   console.log("id", id);
//   console.log("Projectmedia", ProjectMediaData?.reportFile);

//   return (
//     <div className="ProjectReport-container">
//       <div className="btn-container">
//         <Button
//           label={
//             <div className="icon-add" title="Add project">
//               <Plus size={18} color="white" />
//             </div>
//           }
//           onClick={() => {
//             setIsOpen(true);
//           }}
//           className="btn"
//         />
//         <Button
//           label={
//             <div className="icon-add" title="Edit project">
//               <Edit size={18} color="white" />
//             </div>
//           }
//           onClick={() => {}}
//           className="btn"
//         />
//       </div>

//       {/* Hiển thị tất cả file trong reportFile với kiểm tra an toàn */}
//       {ProjectMediaData && ProjectMediaData.reportFile?.length > 0 ? (
//         ProjectMediaData.reportFile.map((file, index) =>
//           isGoogleDriveLink(file) ? (
//             <iframe
//               key={index}
//               width="100%"
//               height="500px"
//               src={getFileUrl(file)}
//               title={`Project Report File ${index + 1}`}
//               onError={(e) => console.log("Lỗi tải iframe từ:", file, e)}
//             />
//           ) : (
//             <div key={index}>File Not Found or Invalid Format: {file}</div>
//           )
//         )
//       ) : (
//         <div>No Report Files Available</div>
//       )}

//       {ReactDOM.createPortal(
//         <FormAddReport
//           isOpen={isOpen}
//           onClose={handleCloseModal}
//           refetch={refetch}
//           projectId={id}
//         />,
//         document.body
//       )}
//     </div>
//   );
// };

// export default ProjectReport;
