import { useNavigate } from "react-router-dom";
import { headerType } from "../../../../Components/Table/OtherType/TableCheckbox-delete";
import "../../ProjectManagement/ListProject.scss";
import { Expense, ExpenseDetail } from "../../../../AxiosConfig/DataType";
import { useAppDispatch } from "../../../../store";
import { CurrentProjectInforActions } from "../../../../Reduxs/CurrenlyProjectInfor/InforCurrentProjectSlice";

export const useCustomHeaders = () => {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();
  // Sử dụng Intl.NumberFormat để định dạng tiền tệ VND
  const formatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  });
  const handleNavigationProfile = (
    ExpenseId: string,
    ProjectId: string,
    ExpenseTitle: string
  ) => {
    dispatch(CurrentProjectInforActions.setExpenseId(ExpenseId));
    dispatch(CurrentProjectInforActions.setExpenseProjectId(ProjectId));
    dispatch(CurrentProjectInforActions.setExpenseTitle(ExpenseTitle));

    // Lưu trạng thái vào sessionStorage
    const Expense = {
      ExpenseId,
      ProjectId,
      ExpenseTitle,
    };
    try {
      sessionStorage.setItem("currentExpense", JSON.stringify(Expense));
    } catch (e) {
      console.error("Lỗi khi lưu vào sessionStorage:", e);
    }
    console.log(`/list-expen-detail/${ExpenseId}`);
    navigate(`/list-expen-detail/${ExpenseId}`, {
      state: { ExpenseId, ExpenseTitle },
    });
  };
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
            maxWidth: "700px",
            width: "auto",
            display: "flex",
            color: "#038E54",
            cursor: "pointer",
            fontWeight: "600",
            whiteSpace: "nowrap", // Ngăn không cho tên xuống dòng
            overflow: "hidden", // Ẩn phần thừa
            textOverflow: "ellipsis",
          }}
          onClick={() => handleNavigationProfile(e.id, e.projectId, e.title)}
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
            maxWidth: "400px",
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

export const useExpenseDetailHeader = () => {
  // Sử dụng Intl.NumberFormat để định dạng tiền tệ VND
  const formatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  });

  const headersCustom: headerType<ExpenseDetail>[] = [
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
      label: "Name",
      value: "item",
      render: (e: ExpenseDetail) => (
        <span
          style={{
            width: "200px",
            display: "flex",
            fontWeight: "600",
            whiteSpace: "nowrap", // Ngăn không cho tên xuống dòng
            overflow: "hidden", // Ẩn phần thừa
            textOverflow: "ellipsis",
          }}
          onClick={() => {}}
        >
          {e.item}
        </span>
      ),
    },
    {
      label: "Quantity",
      value: "quantity",
      render: (e: ExpenseDetail) => (
        <span
          style={{
            width: "200px",
            display: "flex",
            fontWeight: "600",
            whiteSpace: "nowrap", // Ngăn không cho tên xuống dòng
            overflow: "hidden", // Ẩn phần thừa
            textOverflow: "ellipsis",
          }}
          onClick={() => {}}
        >
          {e.quantity}
        </span>
      ),
    },
    {
      label: "Unit Price",
      value: "unitPrice",
      render: (e: ExpenseDetail) => (
        <span
          style={{
            display: "flex",
            width: "200px",
            textAlign: "center",
          }}
        >
          {formatter.format(e.unitPrice)}
        </span>
      ),
    },
    {
      label: "Unit",
      value: "unit",
      render: (e: ExpenseDetail) => (
        <span
          style={{
            width: "200px",
            display: "flex",
            justifyContent: "center",
            fontWeight: "600",
            whiteSpace: "nowrap", // Ngăn không cho tên xuống dòng
            overflow: "hidden", // Ẩn phần thừa
            textOverflow: "ellipsis",
          }}
          onClick={() => {}}
        >
          {e.unit}
        </span>
      ),
    },

    {
      label: "Total Price",
      value: "totalPrice",
      render: (e: ExpenseDetail) => (
        <span
          style={{
            display: "flex",
            justifyContent: "center",
            width: "200px",
            textAlign: "center",
          }}
        >
          {formatter.format(e.totalPrice)}
        </span>
      ),
    },
  ];
  return { headersCustom };
};
