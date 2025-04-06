// import { useEffect, useState } from "react";
// import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
// import {
//   apiResponse,
//   apiResponseListData,
//   ExpenseDetail,
//   ListExpenseDetail,
// } from "../../../../AxiosConfig/DataType";
// import { useAppSelector } from "../../../../store";
// import { useDispatch } from "react-redux";
// import { noticeActions } from "../../../../Reduxs/Notification/Notification";

// const useListExpenseDetail = (pagesize: number, ExpenseId: string) => {
//   const dispatch = useDispatch();
//   const [ListExpenseDetail, setListExpenseDetail] = useState<ExpenseDetail[]>(
//     []
//   );
//   const [TotalCount, setTotalCount] = useState<number>();
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const currentPageIndex = useAppSelector(
//     (state) => state.searchStore.currentPageIndexST
//   );

//   const fetchProjectList = async (data: {
//     pageIndex: number;
//     pageSize: number;
//   }) => {
//     try {
//       const response = (await apiService.getListExpensiveDetail(
//         ExpenseId
//       )) as unknown as apiResponse<ListExpenseDetail[]>;
//       if (response?.statusCode === "Success" && response.data) {
//         // setTotalCount(response.data.totalCount);
//         // Tìm project tương ứng với idProject
//         const Expense = response.data.find(
//           (exp) => exp.expenseId === ExpenseId
//         );
//         if (Expense && Expense.listExpenseDetails) {
//           // console.log("ExpenseDetails", Expense.listExpenseDetails);
//           setListExpenseDetail(Expense.listExpenseDetails); // Chỉ lấy ExpenseDetails của projectId tương ứng
//         } else {
//           setError("Project not found or no ExpenseDetails available");
//         }
//       } else {
//         setError(response?.message || "Failed to load ExpenseDetail list");
//       }
//     } catch (err) {
//       dispatch(
//         noticeActions.setNotification("Error fetching ExpenseDetail list")
//       );
//       dispatch(noticeActions.setIsShowNotice(true));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProjectList({
//       pageIndex: currentPageIndex ? currentPageIndex : 1,
//       pageSize: pagesize,
//     });
//   }, [currentPageIndex, ExpenseId]); // Thêm idProject vào dependency array để refetch khi idProject thay đổi

//   const refetch = () =>
//     fetchProjectList({ pageIndex: currentPageIndex || 1, pageSize: pagesize });

//   return {
//     ListExpenseDetail,
//     loading,
//     error,
//     refetch, // Cung cấp hàm refetch
//   };
// };

// export default useListExpenseDetail;

import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import {
  apiResponse,
  apiResponseListData,
  ExpenseDetail,
  ListExpenseDetail,
} from "../../../../AxiosConfig/DataType";
import { useAppSelector } from "../../../../store";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";

const useListExpenseDetail = (pagesize: number, ExpenseId: string) => {
  const dispatch = useDispatch();
  const [ListExpenseDetail, setListExpenseDetail] = useState<ExpenseDetail[]>(
    []
  );
  const [TotalCount, setTotalCount] = useState<number>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );

  const fetchProjectList = async (data: {
    pageIndex: number;
    pageSize: number;
  }) => {
    try {
      const response = (await apiService.getListExpensiveDetail(
        ExpenseId
      )) as unknown as apiResponse<ListExpenseDetail>;
      if (response?.statusCode === "Success" && response.data) {
        setListExpenseDetail(response.data.listExpenseDetails); // Chỉ lấy ExpenseDetails của projectId tương ứng
        console.log("ListExpenseDetail", response);
      }
    } catch (err) {
      dispatch(
        noticeActions.setNotification("Error fetching ExpenseDetail list")
      );
      dispatch(noticeActions.setIsShowNotice(true));
      console.log("fail");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectList({
      pageIndex: currentPageIndex ? currentPageIndex : 1,
      pageSize: pagesize,
    });
  }, [currentPageIndex, ExpenseId]); // Thêm idProject vào dependency array để refetch khi idProject thay đổi

  const refetch = () =>
    fetchProjectList({ pageIndex: currentPageIndex || 1, pageSize: pagesize });

  return {
    ListExpenseDetail,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useListExpenseDetail;
