import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig"; // Nhập hàm để thiết lập token
import { apiResponse, Project } from "../../../../AxiosConfig/DataType";
import { useDispatch } from "react-redux";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";

const useOneProjectData = (id: string) => {
  const [ProjectData, setProjectData] = useState<Project>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const fetchDetailsProject = async () => {
    setTokenHeader(sessionStorage.getItem("token")); // Thiết lập token
    try {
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
      // dispatch(noticeActions.setNotification("Failed to load project details"));
      // dispatch(noticeActions.setIsShowNotice(true));
    }
  };
  useEffect(() => {
    if (id) {
      //   console.log("📌 ok");
      fetchDetailsProject(); // Gọi hàm lấy chi tiết khi id thay đổi
    } else {
      //   console.log("📌 bỏ qua id vì rỗbg");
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
