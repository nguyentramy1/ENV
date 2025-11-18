import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import {
  apiResponse,
  ProjectList,
  ResponeProjectList,
} from "../../../../AxiosConfig/DataType";
import { useAppSelector } from "../../../../store";
import { useDispatch } from "react-redux";
import { ProjectAction } from "../../../../Reduxs/OptionDropdown/ProjectSlice";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";

const useProjectData = (pageSize?: number, pageIndex?: number) => {
  const dispatch = useDispatch();
  const [ProjectData, setProjectData] = useState<ProjectList>([]);
  const [TotalCount, setTotalCount] = useState<number>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  const fetchProjectList = async (data?: {
    pageIndex?: number;
    pageSize?: number;
  }) => {
    try {
      setLoading(true);
      // Nếu không có data hoặc data rỗng, vẫn gọi API
      const params = data || {}; // Nếu data undefined thì dùng object rỗng

      const response = (await apiService.getListProject(
        params
      )) as unknown as apiResponse<ResponeProjectList<ProjectList>>;

      if (response?.statusCode && response.data) {
        setProjectData(response.data.items);
        setTotalCount(response.data.totalCount);
        const project = response.data.items.map((project) => ({
          value: project.id,
          label: project.title,
          active: project.status === 1,
        }));
        dispatch(ProjectAction.setProjectOption(project));
      } else {
        setError(response?.message || "Failed to load project list");
      }
    } catch (err) {
      setError("Error fetching projectlist");
      let message = "Error fetching projectlist";
      if (error && typeof error === "object" && "message" in error) {
        message = (error as Error).message;
      }
      dispatch(noticeActions.setNotification(message));
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      setLoading(false);
    }
  };

  // Gọi fetchProjectList khi mount hoặc khi pageIndex/pageSize thay đổi
  useEffect(() => {
    fetchProjectList({
      pageIndex: pageIndex, // Có thể là undefined
      pageSize: pageSize, // Có thể là undefined
    });
  }, [pageIndex, pageSize]);

  // Hàm refetch
  const refetch = () =>
    fetchProjectList({
      pageIndex: pageIndex,
      pageSize: pageSize,
    });

  return {
    TotalCount,
    ProjectData,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useProjectData;
