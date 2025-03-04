import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import { useAppSelector } from "../../../../store"; // Nhập hook để truy cập Redux store
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig"; // Nhập hàm để thiết lập token
import { apiResponseListData, Salary } from "../../../../AxiosConfig/DataType";

const useSalaryData = () => {
  const [salaryOptions, setSalaryOptions] = useState<Salary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const getRole = useAppSelector((state) => state.authStore.role); // Lấy vai trò người dùng từ Redux

  const fetchSalaries = async () => {
    setTokenHeader(sessionStorage.getItem("token")); // Thiết lập token
    try {
      const response = (getRole === "admin" || "user"
        ? await apiService.getAllSalaries() // Gọi API để lấy bảng lương
        : undefined) as unknown as apiResponseListData<Salary>;

      if (response?.success && response.result) {
        setSalaryOptions(response.result);
      } else {
        setError(response?.message || "Failed to load salaries");
      }
    } catch (err) {
      setError("Error fetching salaries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalaries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Gọi một lần khi component mount

  return {
    salaryOptions,
    loading,
    error,
    refetch: fetchSalaries, // Cung cấp hàm refetch
  };
};

export default useSalaryData;
