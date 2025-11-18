import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import {
  apiResponse,
  apiResponseListData,
  UserProfile,
} from "../../../../AxiosConfig/DataType";
import { useAppSelector } from "../../../../store";
import { noticeActions } from "../../../../Reduxs/Notification/Notification";
import { useDispatch } from "react-redux";

const useUserProfileData = (pageSize?: number, pageIndex?: number) => {
  const [ListUserProfile, setListUserProfile] = useState<UserProfile[]>([]);
  const [TotalCount, setTotalCount] = useState<number>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch();
  const fetchUserProfileList = async (data?: {
    pageIndex?: number; // Không bắt buộc
    pageSize?: number; // Không bắt buộc
  }) => {
    try {
      // Nếu không có data hoặc data rỗng, vẫn gọi API
      const params = data || {}; // Nếu data undefined thì dùng object rỗng

      const response = (await apiService.getListUserProfile(
        params
      )) as unknown as apiResponse<apiResponseListData<UserProfile>>;

      if (response?.statusCode && response.data) {
        setListUserProfile(response.data.items);
        setTotalCount(response.data.totalCount);
      } else {
        setError(response?.message || "Failed to load UserProfile list");
      }
    } catch (err) {
      dispatch(
        noticeActions.setNotification("Failed to load UserProfile list")
      );
      dispatch(noticeActions.setIsShowNotice(true));
    } finally {
      setLoading(false);
    }
  };

  // Gọi fetchProjectList khi mount hoặc khi pageIndex/pageSize thay đổi
  useEffect(() => {
    fetchUserProfileList({
      pageIndex: pageIndex, // Có thể là undefined
      pageSize: pageSize, // Có thể là undefined
    });
  }, [pageIndex, pageSize]);

  // Hàm refetch
  const refetch = () =>
    fetchUserProfileList({
      pageIndex: pageIndex,
      pageSize: pageSize,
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
