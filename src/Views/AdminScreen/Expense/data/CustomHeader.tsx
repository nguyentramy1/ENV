import { useNavigate } from "react-router-dom";
import { headerType } from "../../../../Components/Table/OtherType/TableCheckbox-delete";
import "../../ProjectManagement/ListProject.scss";
import { Expense } from "../../../../AxiosConfig/DataType";

export const useCustomHeaders = () => {
  const navigate = useNavigate();

  const handleNavigationProfile = (idProfile: string) => {
    navigate(`/list-detail/${idProfile}`, { state: { idProfile } });
  };

  // Sử dụng Intl.NumberFormat để định dạng tiền tệ VND
  const formatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  });

  const headersCustom: headerType<Expense>[] = [
    // {
    //   label: "ID",
    //   value: "id",
    //   render: (e: Expense) => (
    //     <span
    //       style={{
    //         width: "300px",
    //         display: "block",
    //       }}
    //     >
    //       {e.id}
    //     </span>
    //   ),
    // },
    {
      label: "Project",
      value: "title",
      render: (e: Expense) => (
        <span
          style={{
            width: "400px",
            display: "block",
            color: "#038E54",
            cursor: "pointer",
            fontWeight: "600",
            whiteSpace: "nowrap", // Ngăn không cho tên xuống dòng
            overflow: "hidden", // Ẩn phần thừa
            textOverflow: "ellipsis",
          }}
          onClick={() => handleNavigationProfile(e.projectId)}
        >
          {e.title}
        </span>
      ),
    },
    {
      label: "Total (VND)",
      value: "total",
      render: (e: Expense) => (
        <span
          style={{
            display: "flex",
            justifyContent: "center",
            width: "auto",
            textAlign: "center",
          }}
        >
          {formatter.format(e.total)}
        </span>
      ),
    },
  ];
  return { headersCustom };
};
