import React from "react";
import { useNavigate } from "react-router-dom";
import { headerType } from "../../../../Components/Table/OtherType/TableCheckbox-delete";
import "../ListProject.scss";
import { Member, Project } from "../../../../AxiosConfig/DataType";

export const useCustomHeaders = (
  handleOpenGroupLink?: (link: string, OwnerID: string) => void
) => {
  const navigate = useNavigate();
  const handleNavigation = (id: string, name: string) => {
    navigate(`/ListMember/${id}`, { state: { id, name } });
  };

  const handleNavigationProfile = (id: string, idProfile: string) => {
    navigate(`/ProfileMember/${id}`, { state: { id, idProfile } });
  };

  const headersCustom: headerType<Project>[] = [
    {
      label: "ID",
      value: "id",
      render: (e: Project) => (
        <span
          style={{
            width: "139px",
            display: "block",
            padding: "10px",
          }}
        >
          {e.id}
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
    {
      label: "StartDate",
      value: "startDate",
      render: (e: Project) => {
        const date = new Date(e.startDate);
        const formattedDate = new Intl.DateTimeFormat("vi-VN", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })
          .format(date)
          .replace(/\//g, "-"); // Thay "/" thành "-"

        return (
          <span style={{ width: "153px", display: "block" }}>
            {formattedDate}
          </span>
        );
      },
    },
    {
      label: "EndDate",
      value: "endDate",
      render: (e: Project) => {
        const date = new Date(e.endDate);
        const formattedDate = new Intl.DateTimeFormat("vi-VN", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })
          .format(date)
          .replace(/\//g, "-"); // Thay đổi kiểu định dạng

        return (
          <span style={{ width: "153px", display: "block" }}>
            {formattedDate}
          </span>
        );
      },
    },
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
            onClick={() => handleNavigation(e.id, e.title)}
            style={{
              width: "165px",
              display: "block",
              color: "#038E54",
              cursor: "pointer",
              fontWeight: "600",
              whiteSpace: "nowrap", // Ngăn không cho tên xuống dòng
              overflow: "hidden", // Ẩn phần thừa
              textOverflow: "ellipsis",
            }}
            title={"View list member"} // Hiển thị tên đầy đủ khi hover
          >
            {e.limitedMember}
          </span>
        );
      },
    },
    {
      label: "LimitedMember",
      value: "limitedMember",
      render: (e: Project) => (
        <span
          style={{
            width: "30px",
            display: "block",
          }}
        >
          {e.limitedMember}
        </span>
      ),
    },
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
  const headersMember: headerType<Member>[] = [
    {
      label: "ID",
      value: "id",
      render: (e: Member) => (
        <span
          style={{
            width: "139px",
            display: "block",
          }}
        >
          {e.id}
        </span>
      ),
    },
    {
      label: "Project ID",
      value: "ProjectID",
      render: (e: Member) => (
        <span
          style={{
            width: "139px",
            display: "block",
          }}
        >
          {e.projectID}
        </span>
      ),
    },
    {
      label: "UserID",
      value: "UserID",
      render: (e: Member) => (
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
          onClick={() => handleNavigationProfile(e.UserID, e.projectID)}
        >
          {e.UserID}
        </span>
      ),
    },
    {
      label: "Project Role",
      value: "Project Role",
      render: (e: Member) => (
        <span
          style={{
            width: "139px",
            display: "block",
          }}
        >
          {e.ProjectRole}
        </span>
      ),
    },
    {
      label: "Status",
      value: "status",
      render: (e: Member) => (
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
