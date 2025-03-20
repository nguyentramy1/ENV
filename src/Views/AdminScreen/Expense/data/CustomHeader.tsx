import { useNavigate } from "react-router-dom";
import { headerType } from "../../../../Components/Table/OtherType/TableCheckbox-delete";
import "../../ProjectManagement/ListProject.scss";
import { Expense } from "../../../../AxiosConfig/DataType";

export const useCustomHeaders = () => {
  const navigate = useNavigate();

  const handleNavigationProfile = (idProfile: string) => {
    navigate(`/list-detail/${idProfile}`, { state: { idProfile } });
  };

  const headersCustom: headerType<Expense>[] = [
    {
      label: "ID",
      value: "id",
      render: (e: Expense) => (
        <span
          style={{
            width: "300px",
            display: "block",
          }}
        >
          {e.id}
        </span>
      ),
    },
    {
      label: "Project ID",
      value: "projectId",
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
          {e.projectId}
        </span>
      ),
    },
    {
      label: "Total",
      value: "total",
      render: (e: Expense) => (
        <span
          style={{
            width: "600px",
            display: "block",
            textAlign: "center",
          }}
        >
          {e.total}
        </span>
      ),
    },
  ];
  return { headersCustom };
};
