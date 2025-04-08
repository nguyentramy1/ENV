import { useEffect, useState } from "react";
import { apiService } from "../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import { apiResponse, Statistic } from "../../../AxiosConfig/DataType";
import { useAppSelector } from "../../../store";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../Reduxs/Notification/Notification";

const useStatisicData = () => {
  const dispatch = useDispatch();
  const [StatisticReport, setStatisticReport] = useState<Statistic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );

  const fetchProjectList = async () => {
    try {
      const response = (await apiService.getReport()) as unknown as apiResponse<
        Statistic[]
      >;
      if (response?.statusCode === "Success" && response.data) {
        setStatisticReport(response.data);
      } else {
        setError(response?.message || "Failed to load Statistic list");
      }
    } catch (err) {
      setError("Error fetching Statistic list");
      dispatch(noticeActions.setNotification("Error fetching Statistic list"));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectList();
  }, [currentPageIndex]);

  const refetch = () => fetchProjectList();

  return {
    StatisticReport,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useStatisicData;
