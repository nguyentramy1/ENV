import React from "react";
import { useNavigate } from "react-router-dom";
import { headerType } from "../../../../Components/Table/OtherType/TableCheckbox-delete";
import "../ListProject.scss";
import { Participant, Project } from "../../../../AxiosConfig/DataType";
import { useAppDispatch } from "../../../../store";
import { CurrentProjectInforActions } from "../../../../Reduxs/CurrenlyProjectInfor/InforCurrentProjectSlice";
export const useCustomHeaders = (
  handleOpenGroupLink?: (link: string, OwnerID: string) => void
) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const handleNavigation = (id: string, name: string, OwnerID: string) => {
    dispatch(CurrentProjectInforActions.setId(id));
    dispatch(CurrentProjectInforActions.setName(name));
    dispatch(CurrentProjectInforActions.setOwner(OwnerID));

    // Lưu trạng thái vào sessionStorage
    const projectInfo = {
      id,
      name,
      OwnerID,
    };
    try {
      sessionStorage.setItem("currentProjectInfo", JSON.stringify(projectInfo));
    } catch (e) {
      console.error("Lỗi khi lưu vào sessionStorage:", e);
    }

    navigate(`/ListMember/${id}`, { state: { id, name, OwnerID } });
  };

  const handleNavigationProfile = (id: string, idProfile: string) => {
    navigate(`/ProfileMember/${id}`, { state: { id, idProfile } });
  };

  const headersCustom: headerType<Project>[] = [
    // {
    //   label: "ID",
    //   value: "id",
    //   render: (e: Project) => (
    //     <span
    //       style={{
    //         width: "139px",
    //         display: "block",
    //         padding: "10px",
    //       }}
    //     >
    //       {e.id}
    //     </span>
    //   ),
    // },
    {
      label: "Title",
      value: "title",
      render: (e: Project) => (
        <span
          style={{
            width: "253px",
            display: "block",
            color: "#038E54",
            cursor: "pointer",
            fontWeight: "600",
            whiteSpace: "nowrap", // Ngăn không cho tên xuống dòng
            overflow: "hidden", // Ẩn phần thừa
            textOverflow: "ellipsis",
            padding: "5px",
          }}
          onClick={() =>
            handleOpenGroupLink && handleOpenGroupLink(e.groupLink, e.userId)
          }
        >
          {e.title}
        </span>
      ),
    },
    {
      label: "owner",
      value: "owner",
      render: (e: Project) => (
        <span
          style={{
            width: "166px",
            display: "block",
            padding: "5px",
          }}
        >
          {e.owner}
        </span>
      ),
    },

    {
      label: "Duration",
      value: "duration",
      render: (e: Project) => (
        <span
          style={{
            width: "153px",
            display: "block",
            padding: "5px",
          }}
        >
          {e.duration}
        </span>
      ),
    },
    // {
    //   label: "StartDate",
    //   value: "startDate",
    //   render: (e: Project) => {
    //     const date = new Date(e.startDate);
    //     const formattedDate = new Intl.DateTimeFormat("vi-VN", {
    //       day: "2-digit",
    //       month: "2-digit",
    //       year: "numeric",
    //     })
    //       .format(date)
    //       .replace(/\//g, "-"); // Thay "/" thành "-"

    //     return (
    //       <span style={{ width: "153px", display: "block" }}>
    //         {formattedDate}
    //       </span>
    //     );
    //   },
    // },
    // {
    //   label: "EndDate",
    //   value: "endDate",
    //   render: (e: Project) => {
    //     const date = new Date(e.endDate);
    //     const formattedDate = new Intl.DateTimeFormat("vi-VN", {
    //       day: "2-digit",
    //       month: "2-digit",
    //       year: "numeric",
    //     })
    //       .format(date)
    //       .replace(/\//g, "-"); // Thay đổi kiểu định dạng

    //     return (
    //       <span style={{ width: "153px", display: "block" }}>
    //         {formattedDate}
    //       </span>
    //     );
    //   },
    // },
    {
      label: "Address",
      value: "address",
      render: (e: Project) => (
        <span
          style={{
            width: "228px",
            display: "block",
          }}
        >
          {e.address}
        </span>
      ),
    },
    {
      label: "Member",
      value: "member",
      render: (e: Project) => {
        return (
          <span
            onClick={() => handleNavigation(e.id, e.title, e.userId)}
            style={{
              width: "165px",
              display: "flex",
              justifyContent: "center",
              color: "#038E54",
              cursor: "pointer",
              fontWeight: "600",
              whiteSpace: "nowrap", // Ngăn không cho tên xuống dòng
              overflow: "hidden", // Ẩn phần thừa
              textOverflow: "ellipsis",
            }}
            title={"View list member"} // Hiển thị tên đầy đủ khi hover
          >
            {`${e.member} / ${e.limitedMember}`}
          </span>
        );
      },
    },
    // {
    //   label: "LimitedMember",
    //   value: "limitedMember",
    //   render: (e: Project) => (
    //     <span
    //       style={{
    //         width: "30px",
    //         display: "block",
    //       }}
    //     >
    //       {e.limitedMember}
    //     </span>
    //   ),
    // },
    {
      label: "Status",
      value: "status",
      render: (e: Project) => (
        <span
          style={{
            width: "150px",
            display: "block",
          }}
        >
          {e.status}
        </span>
      ),
    },
  ];
  const headersMember: headerType<Participant>[] = [
    // {
    //   label: "ID",
    //   value: "id",
    //   render: (e: Participant) => (
    //     <span
    //       style={{
    //         width: "139px",
    //         display: "block",
    //         padding: "5px",
    //       }}
    //     >
    //       {e.id}
    //     </span>
    //   ),
    // },
    // {
    //   label: "Project ID",
    //   value: "ProjectID",
    //   render: (e: Participant) => (
    //     <span
    //       style={{
    //         width: "139px",
    //         display: "block",
    //       }}
    //     >
    //       {e.projectId}
    //     </span>
    //   ),
    // },
    {
      label: "Name",
      value: "fullName",
      render: (e: Participant) => (
        <span
          style={{
            width: "139px",
            display: "block",
            color: "#038E54",
            cursor: "pointer",
            fontWeight: "600",
            whiteSpace: "nowrap", // Ngăn không cho tên xuống dòng
            overflow: "hidden", // Ẩn phần thừa
            textOverflow: "ellipsis",
          }}
          onClick={() => handleNavigationProfile(e.userId, e.projectId)}
        >
          {e.fullName}
        </span>
      ),
    },
    {
      label: "Project Role",
      value: "projectRole",
      render: (e: Participant) => (
        <span
          style={{
            width: "139px",
            display: "block",
          }}
        >
          {e.projectRole}
        </span>
      ),
    },
    {
      label: "Status",
      value: "status",
      render: (e: Participant) => (
        <span
          style={{
            width: "150px",
            display: "block",
          }}
        >
          {e.status}
        </span>
      ),
    },
  ];
  return { headersCustom, headersMember };
};
