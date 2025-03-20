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

const useDataListCampaign = (pagesize: number) => {
  const dispatch = useDispatch();
  const [ListCampaign, setListCampaign] = useState<Campaign[]>([]);
  const [TotalCount, setTotalCount] = useState<number>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentPageIndex = useAppSelector(
    (state) => state.searchStore.currentPageIndexST
  );
  const fetchCampaignList = async (data: {
    pageIndex: number;
    pageSize: number;
  }) => {
    try {
      const response = (await apiService.getListCampaign(
        data
      )) as unknown as apiResponse<apiResponseListData<Campaign>>;

      if (response?.statusCode && response.data) {
        setListCampaign(response.data.items);
        setTotalCount(response.data.totalCount);
        const campaign = response.data.items.map((campaign) => ({
          value: campaign.id,
          label: campaign.title,
          active: campaign.status === 0,
        }));
        dispatch(CampaignAction.setCampaignOption(campaign));
      } else {
        setError(response?.message || "Failed to load Campaign list");
      }
    } catch (err) {
      setError("Error fetching Campaignlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaignList({
      pageIndex: currentPageIndex ? currentPageIndex : 1,
      pageSize: pagesize,
    });
  }, [currentPageIndex]); // Gọi một lần khi component mount
  const refetch = () =>
    fetchCampaignList({ pageIndex: currentPageIndex || 1, pageSize: pagesize });
  return {
    TotalCount,
    ListCampaign,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useDataListCampaign;
