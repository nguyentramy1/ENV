import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import {
  apiResponse,
  apiResponseListData,
  Expense,
} from "../../../../AxiosConfig/DataType";
import { useAppSelector } from "../../../../store";

const useExpenseData = (pagesize: number) => {
  const [ListExpense, setListExpense] = useState<Expense[]>([]);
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
      const response = (await apiService.getListExpensive(
        data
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

  useEffect(() => {
    fetchProjectList({
      pageIndex: currentPageIndex ? currentPageIndex : 1,
      pageSize: pagesize,
    });
  }, [currentPageIndex]); // Gọi một lần khi component mount
  const refetch = () =>
    fetchProjectList({ pageIndex: currentPageIndex || 1, pageSize: pagesize });
  return {
    TotalCount,
    ListExpense,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useExpenseData;
