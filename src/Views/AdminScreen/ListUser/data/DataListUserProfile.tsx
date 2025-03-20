import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import {
  apiResponse,
  apiResponseListData,
  UserProfile,
} from "../../../../AxiosConfig/DataType";
import { useAppSelector } from "../../../../store";

const useUserProfileData = (pagesize: number) => {
  const [ListUserProfile, setListUserProfile] = useState<UserProfile[]>([]);
  const [TotalCount, setTotalCount] = useState<number>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  const fetchUserProfileList = async (data: {
    pageIndex: number;
    pageSize: number;
  }) => {
    try {
      const response = (await apiService.getListUserProfile(
        data
      )) as unknown as apiResponse<apiResponseListData<UserProfile>>;

      if (response?.statusCode && response.data) {
        setListUserProfile(response.data.items);
        setTotalCount(response.data.totalCount);
      } else {
        setError(response?.message || "Failed to load UserProfile list");
      }
    } catch (err) {
      setError("Error fetching UserProfile list");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfileList({
      pageIndex: currentPageIndex ? currentPageIndex : 1,
      pageSize: pagesize,
    });
  }, [currentPageIndex]); // Gọi một lần khi component mount
  const refetch = () =>
    fetchUserProfileList({
      pageIndex: currentPageIndex || 1,
      pageSize: pagesize,
    });
  return {
    TotalCount,
    ListUserProfile,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useUserProfileData;
