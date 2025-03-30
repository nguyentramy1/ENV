import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";
import {
  apiResponse,
  ProjectMedia,
  apiResponseListData,
} from "../../../../AxiosConfig/DataType";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";

const useProjectMediaData = (ProjectID: string) => {
  const [ListProjectMediaData, setListProjectMediaData] = useState<
    ProjectMedia[]
  >([]);
  const [ProjectMediaData, setProjectMediaData] = useState<ProjectMedia>();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjectList = async () => {
    const data = { pageIndex: 1, pageSize: 102 };
    try {
      setTokenHeader(sessionStorage.getItem("token")); // Thiết lập token
      setLoading(true);
      const response = (await apiService.getListProjectMedia(
        data
      )) as unknown as apiResponse<apiResponseListData<ProjectMedia>>;

      if (response?.statusCode && response.data) {
        // Lọc các items có projectId trùng với ProjectID
        const filteredItems = response.data.items.filter(
          (item) => item.projectId === ProjectID
        );

        setListProjectMediaData(filteredItems);
        // lấy item đầu tiên làm ProjectMediaData
        if (filteredItems.length > 0) {
          setProjectMediaData(filteredItems[0]);
        }
      } else {
        setError(response?.message || "Failed to load project list");
      }
      // console.log("tròn aoi", ProjectMediaData);
    } catch (err) {
      setError("Error fetching projectlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectList();
  }, [ProjectID]); // Gọi lại khi ProjectID thay đổi

  return {
    ProjectMediaData,
    ListProjectMediaData, // Thêm property này để return danh sách đã lọc
    loading,
    error,
    refetch: fetchProjectList,
  };
};

export default useProjectMediaData;
