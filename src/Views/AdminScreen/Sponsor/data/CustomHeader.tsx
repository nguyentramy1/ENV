import { useNavigate } from "react-router-dom";
import { headerType } from "../../../../Components/Table/OtherType/TableCheckbox-delete";
import "../../ProjectManagement/ListProject.scss";
import { Sponsor } from "../../../../AxiosConfig/DataType";

export const useCustomHeaders = () => {
  const navigate = useNavigate();

  const handleNavigationProfile = (idProfile: string) => {
    navigate(`/list-detail/${idProfile}`, { state: { idProfile } });
  };

  const headersCustom: headerType<Sponsor>[] = [
    // {
    //   label: "ID",
    //   value: "id",
    //   render: (e: Sponsor) => (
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
      label: "Full Name",
      value: "name",
      render: (e: Sponsor) => (
        <span
          style={{
            width: "auto",
            display: "block",
            textAlign: "center",
          }}
        >
          {e.name}
        </span>
      ),
    },
    {
      label: "Contribute type",
      value: "contributeType",
      render: (e: Sponsor) => {
        const typeMap: { [key: number]: string } = {
          0: "cash",
          1: "item",
          2: "service",
        };
        return (
          <span
            style={{
              width: "auto",
              display: "block",
              textAlign: "center",
            }}
          >
            {typeMap[e.contributeType] || "unknown"}
          </span>
        );
      },
    },
    {
      label: "Contact",
      value: "contactInfo",
      render: (e: Sponsor) => (
        <span
          style={{
            width: "auto",
            display: "block",
            textAlign: "center",
          }}
        >
          {e.contactInfo}
        </span>
      ),
    },
    {
      label: "Address",
      value: "address",
      render: (e: Sponsor) => (
        <span
          style={{
            width: "auto",
            display: "block",
            textAlign: "center",
          }}
        >
          {e.address}
        </span>
      ),
    },
    {
      label: "Notes",
      value: "notes",
      render: (e: Sponsor) => (
        <span
          style={{
            width: "auto",
            display: "block",
            textAlign: "center",
          }}
        >
          {e.notes}
        </span>
      ),
    },
  ];
  return { headersCustom };
};
