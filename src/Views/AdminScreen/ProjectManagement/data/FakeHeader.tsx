import React from "react";
import { useNavigate } from "react-router-dom";
import { headerType } from "../../../../Components/Table/OtherType/TableCheckbox-delete";
import "../ListProject.scss";
import { Project } from "../../../../AxiosConfig/DataType";

export const useCustomHeaders = () => {
  const navigate = useNavigate();
  const handleNavigation = (
    id: string,
    name: string,
  ) => {
    navigate(`/ListMember/${id}`, { state: { id, name } });
  };

  const MAX_LENGTH = 100;

  const headersCustom: headerType<Project>[] = [
    {
        label: "ID",
        value: "id",
        render: (e: Project) => (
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
        label: "owner",
        value: "owner",
        render: (e: Project) => (
          <span
            style={{
              width: "166px",
              display: "block",
            }}
          >
            {e.owner}
          </span>
        ),
      },
    //   {
    //     label: "CampaignID",
    //     value: "CampaignID",
    //     render: (e: Project) => (
    //       <span
    //         style={{
    //           width: "166px",
    //           display: "block",
    //         }}
    //       >
    //         {e.CampaignID}
    //       </span>
    //     ),
    //   },
      {
        label: "Title",
        value: "title",
        render: (e: Project) => (
          <span
            style={{
              width: "253px",
              display: "block",
            }}
          >
            {e.title}
          </span>
        ),
      },
    // {
    //     label: "Description",
    //     value: "Description",
    //     render: (e: Project) => (
    //       <span
    //         style={{
    //           width: "150px",
    //           display: "block",
    //         }}
    //       >
    //         {e.Description}
    //       </span>
    //     ),
    // },
    {
        label: "Duration",
        value: "duration",
        render: (e: Project) => (
          <span
            style={{
              width: "153px",
              display: "block",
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
          }).format(date).replace(/\//g, "-"); // Thay "/" thành "-"
          
          return (
            <span style={{ width: "153px", display: "block" }}>{formattedDate}</span>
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
          }).format(date).replace(/\//g, "-"); // Thay đổi kiểu định dạng
  
          return (
            <span style={{ width: "153px", display: "block" }}>{formattedDate}</span>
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
              onClick={() =>
                handleNavigation( e.id, e.title)
              }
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
              width: "50px",
              display: "block",
            }}
          >
            {e.status}
          </span>
        ),
    },
    
  ];
  return headersCustom;
};
