import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig"; // Nhập hàm để thiết lập token
import { apiResponse, ProjectMedia } from "../../../../AxiosConfig/DataType";
import { loadingActions } from "../../../../Reduxs/LoadingSlice";
import { useAppDispatch } from "../../../../store";

const useDataReport = (id: string) => {
  const [ReportData, setReportData] = useState<ProjectMedia>();
  const [error, setError] = useState<string | null>(null);

  const dispatch = useAppDispatch();
  const fetchDetailsReport = async () => {
    try {
      dispatch(loadingActions.setloading(true));
      const response = (await apiService.getOneProjectMedia(
        id
      )) as unknown as apiResponse<ProjectMedia>; // Gọi API để lấy chi tiết lương
      if (response?.statusCode && response.data) {
        setReportData(response.data);
      } else {
        throw new Error(response?.message || "Failed to load Report details");
      }
    } catch (err) {
      setError("Error fetching Report details");
    } finally {
      dispatch(loadingActions.setloading(false));
    }
  };
  useEffect(() => {
    if (id) {
      //   console.log("📌 ok");
      fetchDetailsReport(); // Gọi hàm lấy chi tiết khi id thay đổi
    } else {
      //   console.log("📌 bỏ qua id vì rỗbg");
    }
  }, [id]);

  return {
    ReportData,
    error,
    refetch: fetchDetailsReport,
  };
};

export default useDataReport;
