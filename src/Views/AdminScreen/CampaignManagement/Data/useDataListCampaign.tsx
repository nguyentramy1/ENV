import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import {
  apiResponse,
  Campaign,
  apiResponseListData,
} from "../../../../AxiosConfig/DataType";
import { useAppSelector } from "../../../../store";
import { CampaignAction } from "../../../../Reduxs/OptionDropdown/CampaignSlice";
import { useDispatch } from "react-redux";

const useDataListCampaign = (pageSize?: number, pageIndex?: number) => {
  const dispatch = useDispatch();
  const [ListCampaign, setListCampaign] = useState<Campaign[]>([]);
  const [TotalCount, setTotalCount] = useState<number>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  const fetchCampaignList = async (data?: {
    pageIndex?: number;
    pageSize?: number;
  }) => {
    try {
      const params = data || {};
      const response = (await apiService.getListCampaign(
        params
      )) as unknown as apiResponse<apiResponseListData<Campaign>>;

      if (response?.statusCode && response.data) {
        setListCampaign(response.data.items);
        setTotalCount(response.data.totalCount);
      } else {
        setError(response?.message || "Failed to load Campaign list");
      }
    } catch (err) {
      setError("Error fetching Campaignlist");
    } finally {
      setLoading(false);
    }
  };

  // Gọi fetchProjectList khi mount hoặc khi pageIndex/pageSize thay đổi
  useEffect(() => {
    fetchCampaignList({
      pageIndex: pageIndex, // Có thể là undefined
      pageSize: pageSize, // Có thể là undefined
    });
  }, [pageIndex, pageSize]);

  // Hàm refetch
  const refetch = () =>
    fetchCampaignList({
      pageIndex: pageIndex,
      pageSize: pageSize,
    });
  return {
    TotalCount,
    ListCampaign,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useDataListCampaign;
