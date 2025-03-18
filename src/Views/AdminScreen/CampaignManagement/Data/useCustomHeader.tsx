import React from "react";
import { useNavigate } from "react-router-dom";
import { headerType } from "../../../../Components/Table/OtherType/TableCheckbox-delete";
import { Campaign } from "../../../../AxiosConfig/DataType";

export const useCustomHeaders = (
  handleOpenGroupLink?: (link: string) => void
) => {
  const navigate = useNavigate();
  const handleNavigation = (id: string, name: string) => {
    navigate(`/ListMember/${id}`, { state: { id, name } });
  };

  const headersCustom: headerType<Campaign>[] = [
    {
      label: "ID",
      value: "id",
      render: (e: Campaign) => (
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
      label: "Title",
      value: "title",
      render: (e: Campaign) => (
        <span
          style={{
            width: "166px",
            display: "block",
          }}
        >
          {e.title}
        </span>
      ),
    },
    {
      label: "Description",
      value: "description",
      render: (e: Campaign) => (
        <span
          style={{
            width: "139px",
            display: "block",
          }}
        >
          {e.description}
        </span>
      ),
    },
    {
      label: "Main Owner",
      value: "mainOwner",
      render: (e: Campaign) => (
        <span
          style={{
            width: "153px",
            display: "block",
          }}
        >
          {e.mainOwner}
        </span>
      ),
    },
    {
      label: "Contact Number",
      value: "contactNumber",
      render: (e: Campaign) => (
        <span
          style={{
            width: "153px",
            display: "block",
          }}
        >
          {e.contactNumber}
        </span>
      ),
    },
    {
      label: "Project Amount",
      value: "projectAmount",
      render: (e: Campaign) => (
        <span
          style={{
            width: "153px",
            display: "block",
          }}
        >
          {e.projectAmount}
        </span>
      ),
    },
    {
      label: "Start Date",
      value: "startDate",
      render: (e: Campaign) => {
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
      label: "End Date",
      value: "endDate",
      render: (e: Campaign) => {
        const date = new Date(e.endDate);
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
      label: "Status",
      value: "status",
      render: (e: Campaign) => (
        <span
          style={{
            width: "153px",
            display: "block",
          }}
        >
          {e.status}
        </span>
      ),
    },
  ];

  return { headersCustom };
};
