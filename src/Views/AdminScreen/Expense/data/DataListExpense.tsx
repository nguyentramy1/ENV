// import { useEffect, useState } from "react";
// import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
// import {
//   apiResponse,
//   apiResponseListData,
//   Expense,
// } from "../../../../AxiosConfig/DataType";
// import { useAppSelector } from "../../../../store";

// const useExpenseData = (pagesize: number) => {
//   const [ListExpense, setListExpense] = useState<Expense[]>([]);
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
//       const response = (await apiService.getListExpensive(
//         data
//       )) as unknown as apiResponse<apiResponseListData<Expense>>;

//       if (response?.statusCode && response.data) {
//         setListExpense(response.data.items);
//         setTotalCount(response.data.totalCount);
//       } else {
//         setError(response?.message || "Failed to load Expense list");
//       }
//     } catch (err) {
//       setError("Error fetching Expense list");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProjectList({
//       pageIndex: currentPageIndex ? currentPageIndex : 1,
//       pageSize: pagesize,
//     });
//   }, [currentPageIndex]); // Gọi một lần khi component mount
//   const refetch = () =>
//     fetchProjectList({ pageIndex: currentPageIndex || 1, pageSize: pagesize });
//   return {
//     TotalCount,
//     ListExpense,
//     loading,
//     error,
//     refetch, // Cung cấp hàm refetch
//   };
// };

// export default useExpenseData;
//Search FE

import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import {
  apiResponse,
  apiResponseListData,
  Expense,
} from "../../../../AxiosConfig/DataType";

const useExpenseData = (pageSize?: number, pageIndex?: number) => {
  const [ListExpense, setListExpense] = useState<Expense[]>([]);
  const [TotalCount, setTotalCount] = useState<number>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjectList = async (data?: {
    pageIndex?: number; // Không bắt buộc
    pageSize?: number; // Không bắt buộc
  }) => {
    // Nếu không có data hoặc data rỗng, vẫn gọi API
    const params = data || {}; // Nếu data undefined thì dùng object rỗng
    try {
      const response = (await apiService.getListExpensive(
        params
      )) as unknown as apiResponse<apiResponseListData<Expense>>;

      if (response?.statusCode && response.data) {
        setListExpense(response.data.items);
        setTotalCount(response.data.totalCount);
      } else {
        setError(response?.message || "Failed to load Expense list");
      }
    } catch (err) {
      setError("Error fetching Expense list");
    } finally {
      setLoading(false);
    }
  };
  // Gọi fetchProjectList khi mount hoặc khi pageIndex/pageSize thay đổi
  useEffect(() => {
    fetchProjectList({
      pageIndex: pageIndex, // Có thể là undefined
      pageSize: pageSize, // Có thể là undefined
    });
  }, [pageIndex, pageSize]);

  // Hàm refetch
  const refetch = () =>
    fetchProjectList({
      pageIndex: pageIndex,
      pageSize: pageSize,
    });

  return {
    TotalCount,
    ListExpense,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useExpenseData;
