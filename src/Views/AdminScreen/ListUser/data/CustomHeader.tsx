import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { headerType } from "../../../../Components/Table/OtherType/TableCheckbox-delete";
import "../../ProjectManagement/ListProject.scss";
import { UserProfile } from "../../../../AxiosConfig/DataType";
import Image from "../../../../Assets/Image/Image-Bg.svg";
import { CircleUser } from "lucide-react";
export const useCustomHeaders = () => {
  const navigate = useNavigate();
  const getIframeUrl = (avatar?: string) => {
    if (!avatar) return "https://via.placeholder.com/200"; // URL mặc định nếu không có avatar
    if (avatar.includes("drive.google.com")) {
      const id = avatar.match(/id=([^&]+)/)?.[1];
      return id ? `https://drive.google.com/file/d/${id}/preview` : avatar;
    }
    return avatar;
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
      label: "Full name",
      value: "firstName,lastName",
      render: (e: UserProfile) => (
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* {e.avatar.includes("http") ? (
            e.avatar.includes("drive.google.com") ? (
              <div
                style={{
                  position: "relative",
                  width: "24px",
                  height: "24px",
                  overflow: "hidden",
                  borderRadius: "50%",
                }}
              >
                <iframe
                  src={getIframeUrl(e.avatar)}
                  width="24px" // Kích thước lớn hơn để chứa nội dung
                  height="24px"
                />
              </div>
            ) : (
              <img
                src={e.avatar}
                width="24px"
                height="24px"
                style={{ border: "none", borderRadius: "50%" }}
              />
            )
          ) : (
            <CircleUser size={24} />
          )} */}

          <span
            style={{
              width: "120px",
              display: "block",
              marginLeft: "5px",
            }}
          >
            {e.firstName} {e.lastName}
          </span>
        </div>
      ),
    },
    // {
    //   label: "Last Name",
    //   value: "lastName",
    //   render: (e: UserProfile) => (
    //     <span
    //       style={{
    //         width: "150px",
    //         display: "block",
    //       }}
    //     >
    //       {e.lastName}
    //     </span>
    //   ),
    // },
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
