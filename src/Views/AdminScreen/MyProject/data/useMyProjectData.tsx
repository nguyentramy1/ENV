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

const useMyProjectData = (userId: string, pageSize: number) => {
  const dispatch = useDispatch();
  const [myProjectData, setMyProjectData] = useState<ProjectList>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );

  const fetchProjectList = async ({
    pageIndex,
    pageSize,
    userId,
  }: {
    pageIndex: number;
    pageSize: number;
    userId: string;
  }) => {
    try {
      setLoading(true);
      setError(null);
      const response = (await apiService.getProjectsByUser(
        userId,
        pageIndex,
        pageSize
      )) as unknown as apiResponse<ResponeProjectList<ProjectList>>;

      if (response?.statusCode && response.data) {
        setMyProjectData(response.data.items);
        setTotalCount(response.data.totalCount);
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
      pageIndex: currentPageIndex || 1,
      pageSize: pageSize,
      userId: userId,
    });
  }, [currentPageIndex, pageSize, userId]);

  const refetch = () =>
    fetchProjectList({
      pageIndex: currentPageIndex || 1,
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
