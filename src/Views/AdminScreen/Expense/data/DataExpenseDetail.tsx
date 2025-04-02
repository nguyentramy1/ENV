// useOneExpenseDetailData (giữ nguyên nhưng bổ sung loading để kiểm soát tốt hơn)
import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";
import {
  apiResponse,
  Expense,
  ExpenseDetail,
} from "../../../../AxiosConfig/DataType";
import { loadingActions } from "../../../../Reduxs/LoadingSlice";
import { useAppDispatch } from "../../../../store";

const useOneExpenseDetailData = (id: string) => {
  const dispatch = useAppDispatch();
  const [ExpenseDetailData, setExpenseDetailData] =
    useState<ExpenseDetail | null>(null); // Thêm null để tránh undefined
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false); // Thêm trạng thái loading

  const fetchDetailsExpenseDetail = async () => {
    if (!id) return; // Bỏ qua nếu id rỗng
    setLoading(true);
    try {
      setTokenHeader(sessionStorage.getItem("token"));
      const response = (await apiService.getOneExpenseDetail(
        id
      )) as unknown as apiResponse<ExpenseDetail>;
      if (response?.statusCode && response.data) {
        setExpenseDetailData(response.data);
      } else {
        throw new Error(response?.message || "Failed to load Expense details");
      }
    } catch (err) {
      setError("Error fetching Expense details");
    } finally {
      setLoading(false);
      dispatch(loadingActions.setloading(false));
    }
  };

  useEffect(() => {
    if (id) {
      fetchDetailsExpenseDetail();
    } else {
      setExpenseDetailData(null); // Reset nếu id rỗng
    }
  }, [id]);

  return {
    ExpenseDetailData,
    error,
    loading, // Trả thêm loading để component biết khi nào dữ liệu đang tải
    refetch: fetchDetailsExpenseDetail,
  };
};

export default useOneExpenseDetailData;
