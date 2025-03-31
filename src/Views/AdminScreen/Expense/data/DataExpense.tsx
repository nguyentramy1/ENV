// useOneExpenseData (giữ nguyên nhưng bổ sung loading để kiểm soát tốt hơn)
import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";
import { apiResponse, Expense } from "../../../../AxiosConfig/DataType";
import { loadingActions } from "../../../../Reduxs/LoadingSlice";
import { useAppDispatch } from "../../../../store";

const useOneExpenseData = (id: string) => {
  const dispatch = useAppDispatch();
  const [ExpenseData, setExpenseData] = useState<Expense | null>(null); // Thêm null để tránh undefined
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false); // Thêm trạng thái loading

  const fetchDetailsExpense = async () => {
    if (!id) return; // Bỏ qua nếu id rỗng
    setLoading(true);
    try {
      setTokenHeader(sessionStorage.getItem("token"));
      const response = (await apiService.getOneExpense(
        id
      )) as unknown as apiResponse<Expense>;
      if (response?.statusCode && response.data) {
        setExpenseData(response.data);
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
      fetchDetailsExpense();
    } else {
      setExpenseData(null); // Reset nếu id rỗng
    }
  }, [id]);

  return {
    ExpenseData,
    error,
    loading, // Trả thêm loading để component biết khi nào dữ liệu đang tải
    refetch: fetchDetailsExpense,
  };
};

export default useOneExpenseData;
