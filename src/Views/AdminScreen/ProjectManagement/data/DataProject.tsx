import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig"; // Nhập hàm để thiết lập token
import { apiResponse, Project } from "../../../../AxiosConfig/DataType";

const useOneProjectData = (id: string) => {
  const [ProjectData, setProjectData] = useState<Project>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const fetchDetailsProject = async () => {
    setTokenHeader(sessionStorage.getItem("token")); // Thiết lập token
    try {
      console.log("này là trong chỗ lấy dữ liệu", id, typeof id);

      const response = (await apiService.getProject(
        id
      )) as unknown as apiResponse<Project>; // Gọi API để lấy chi tiết lương
      if (response?.statusCode && response.data) {
        setProjectData(response.data);
      } else {
        throw new Error(response?.message || "Failed to load project details");
      }
    } catch (err) {
      setError("Error fetching project details");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (id) {
      console.log("📌 ok");
      fetchDetailsProject(); // Gọi hàm lấy chi tiết khi id thay đổi
    } else {
      console.log("📌 bỏ qua id vì rỗbg");
    }
  }, []);

  return {
    ProjectData,
    error,
    loading,
    refetch: fetchDetailsProject,
  };
};

export default useOneProjectData;
