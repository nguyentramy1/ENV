import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { headerType } from "../../../../Components/Table/OtherType/TableCheckbox-delete";
import "../../ProjectManagement/ListProject.scss";
import { UserProfile } from "../../../../AxiosConfig/DataType";
import { Select } from "antd";

export const useCustomHeaders = () => {
  const navigate = useNavigate();

  const handleNavigationProfile = (idProfile: string) => {
    navigate(`/list-detail/${idProfile}`, { state: { idProfile } });
  };
  const [selectedStatus, setSelectedStatus] = useState<number | undefined>(0);
  const headersCustom: headerType<UserProfile>[] = [
    // {
    //   label: "ID",
    //   value: "id",
    //   render: (e: UserProfile) => (
    //     <span
    //       style={{
    //         width: "139px",
    //         display: "block",
    //       }}
    //     >
    //       {e.id}
    //     </span>
    //   ),
    // },
    {
      label: "First Name",
      value: "firstName",
      render: (e: UserProfile) => (
        <span
          style={{
            width: "120px",
            display: "block",
          }}
        >
          {e.firstName}
        </span>
      ),
    },
    {
      label: "Last Name",
      value: "lastName",
      render: (e: UserProfile) => (
        <span
          style={{
            width: "150px",
            display: "block",
          }}
        >
          {e.lastName}
        </span>
      ),
    },
    {
      label: "Email",
      value: "email",
      render: (e: UserProfile) => (
        <span
          style={{
            width: "150px",
            display: "block",
          }}
        >
          {e.email}
        </span>
      ),
    },
    {
      label: "Phone",
      value: "phoneNumber",
      render: (e: UserProfile) => (
        <span
          style={{
            width: "150px",
            display: "block",
          }}
        >
          {e.phoneNumber}
        </span>
      ),
    },
    {
      label: "DoB",
      value: "dateOfBirth",
      render: (e: UserProfile) => {
        const date = new Date(e.dateOfBirth);
        const formattedDate = new Intl.DateTimeFormat("vi-VN", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })
          .format(date)
          .replace(/\//g, "-"); // Thay "/" thành "-"

        return (
          <span style={{ width: "120px", display: "block" }}>
            {formattedDate}
          </span>
        );
      },
    },
    {
      label: "Gender",
      value: "gender",
      render: (e: UserProfile) => (
        <span
          style={{
            width: "150px",
            display: "block",
          }}
        >
          {e.gender === 0
            ? "Male"
            : e.gender === 1
            ? "Female"
            : e.gender === 2
            ? "Other"
            : "N/A"}
        </span>
      ),
    },
    {
      label: "Address",
      value: "address",
      render: (e: UserProfile) => (
        <span
          style={{
            width: "150px",
            display: "block",
          }}
        >
          {e.address}
        </span>
      ),
    },
    {
      label: "Status",
      value: "status",
    },
  ];

  return { headersCustom };
};
