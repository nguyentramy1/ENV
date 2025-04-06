import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";
import {
  apiResponse,
  ProjectList,
  ResponeProjectList,
} from "../../../../AxiosConfig/DataType";
import { useAppSelector } from "../../../../store";
import { useDispatch } from "react-redux";
import { ProjectAction } from "../../../../Reduxs/OptionDropdown/ProjectSlice";

const useMyProjectData = (
  userId: string,
  pageSize?: number,
  pageIndex?: number
) => {
  const dispatch = useDispatch();
  const [myProjectData, setMyProjectData] = useState<ProjectList>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjectList = async ({
    pageIndex,
    pageSize,
    userId,
  }: {
    pageIndex?: number; // Không bắt buộc
    pageSize?: number; // Không bắt buộc
    userId: string;
  }) => {
    try {
      setLoading(true);
      setError(null);

      // Gán giá trị mặc định nếu không có pageIndex hoặc pageSize
      const params = {
        userId,
        pageIndex: pageIndex, // Mặc định là 1 nếu không truyền
        pageSize: pageSize, // Mặc định là 10 nếu không truyền
      };

      const response = (await apiService.getProjectsByUser(
        params.userId,
        params.pageIndex,
        params.pageSize
      )) as unknown as apiResponse<ResponeProjectList<ProjectList>>;

      if (response?.statusCode && response.data) {
        setMyProjectData(response.data.items || []);
        setTotalCount(response.data.totalCount || 0);
      } else {
        throw new Error(response?.message || "Failed to load project list");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Error fetching project list";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectList({
      pageIndex: pageIndex,
      pageSize: pageSize,
      userId: userId,
    });
  }, [pageIndex, pageSize, userId]);

  const refetch = () =>
    fetchProjectList({
      pageIndex: pageIndex,
      pageSize: pageSize,
      userId: userId,
    });

  return {
    totalCount,
    myProjectData,
    loading,
    error,
    refetch,
  };
};

export default useMyProjectData;
