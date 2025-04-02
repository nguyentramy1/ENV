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

const useProjectData = (pagesize: number) => {
  const dispatch = useDispatch();
  const [ProjectData, setProjectData] = useState<ProjectList>([]);
  const [TotalCount, setTotalCount] = useState<number>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  const fetchProjectList = async (data: {
    pageIndex: number;
    pageSize: number;
  }) => {
    try {
      setLoading(true);
      const response = (await apiService.getListProject(
        data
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

  useEffect(() => {
    fetchProjectList({
      pageIndex: currentPageIndex ? currentPageIndex : 1,
      pageSize: pagesize,
    });
  }, [currentPageIndex]); // Gọi một lần khi component mount
  const refetch = () =>
    fetchProjectList({ pageIndex: currentPageIndex || 1, pageSize: pagesize });
  return {
    TotalCount,
    ProjectData,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useProjectData;
