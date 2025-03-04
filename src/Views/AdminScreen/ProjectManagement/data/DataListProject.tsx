import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig"; // Nhập hàm để thiết lập token
import { apiResponse, ProjectList } from "../../../../AxiosConfig/DataType";
import { data } from "react-router-dom";

const useProjectData = () => {
  const [ProjectData, setProjectData] = useState<ProjectList>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const fetchProjectList = async (data: { pageIndex: 1; pageSize: 10 }) => {
    
    setTokenHeader(sessionStorage.getItem("token")); // Thiết lập token
    try {
      const response = (await apiService.getListProject(data) ) as unknown as apiResponse<ProjectList>;

      if (response?.statusCode && response.data) {
        setProjectData(response.data);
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
    fetchProjectList({ pageIndex: 1, pageSize: 10 });
  }, []); // Gọi một lần khi component mount

  return {
    ProjectData,
    loading,
    error,
    refetch: fetchProjectList, // Cung cấp hàm refetch
  };
};

export default useProjectData;
