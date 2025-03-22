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

const useDataCampaignOption = () => {
  const dispatch = useDispatch();
  const [ListCampaign, setListCampaign] = useState<Campaign[]>([]);
  const [TotalCount, setTotalCount] = useState<number>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCampaignList = async (data: {
    pageIndex: number;
    pageSize: number;
  }) => {
    try {
      setLoading(true); // Đảm bảo trạng thái loading được cập nhật trước khi gọi API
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
      setError("Error fetching Campaign list");
      console.error(err); // Thêm log để debug nếu cần
    } finally {
      setLoading(false);
    }
  };

  // Chỉ chạy khi component mount (tương đương với trang được refresh)
  useEffect(() => {
    fetchCampaignList({
      pageIndex: 1,
      pageSize: 59, // Giữ pageSize nhất quán
    });
  }, []); // Mảng phụ thuộc rỗng -> chỉ chạy một lần khi mount

  // Hàm refetch để gọi lại dữ liệu thủ công nếu cần
  const refetch = () => fetchCampaignList({ pageIndex: 1, pageSize: 59 }); // Sửa pageSize từ 57 về 59 cho đồng nhất

  return {
    TotalCount,
    ListCampaign,
    loading,
    error,
    refetch, // Cung cấp hàm refetch
  };
};

export default useDataCampaignOption;
