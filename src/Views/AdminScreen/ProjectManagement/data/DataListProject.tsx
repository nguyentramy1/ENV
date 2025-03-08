import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig"; // Nhập hàm để thiết lập token
import {
  apiResponse,
  ProjectList,
  ResponeProjectList,
} from "../../../../AxiosConfig/DataType";
import { useAppSelector } from "../../../../store";

const useProjectData = () => {
  const [ProjectData, setProjectData] = useState<ProjectList>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  const fetchProjectList = async (data: {
    pageIndex: number;
    pageSize: 10;
  }) => {
    setTokenHeader(sessionStorage.getItem("token")); // Thiết lập token
    try {
      const response = (await apiService.getListProject(
        data
      )) as unknown as apiResponse<ResponeProjectList<ProjectList>>;

      if (response?.statusCode && response.data) {
        setProjectData(response.data.items);
      } else {
        setError(response?.message || "Failed to load project list");
      }
    } catch (err) {
      setError("Error fetching projectlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectList({
      pageIndex: currentPageIndex ? currentPageIndex : 1,
      pageSize: 10,
    });
  }, []); // Gọi một lần khi component mount
  const refetch = () =>
    fetchProjectList({ pageIndex: currentPageIndex || 1, pageSize: 10 });
  return {
    ProjectData,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useProjectData;
