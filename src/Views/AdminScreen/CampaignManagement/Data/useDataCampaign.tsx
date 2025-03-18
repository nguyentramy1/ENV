import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService"; // Nhập dịch vụ API
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig"; // Nhập hàm để thiết lập token
import { apiResponse, Campaign } from "../../../../AxiosConfig/DataType";

const useOneCampaignData = (id: string) => {
  const [CampaignData, setCampaignData] = useState<Campaign>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const fetchDetailsCampaign = async () => {
    try {
      const response = (await apiService.getCampaign(
        id
      )) as unknown as apiResponse<Campaign>; // Gọi API để lấy chi tiết lương
      if (response?.statusCode && response.data) {
        setCampaignData(response.data);
      } else {
        throw new Error(response?.message || "Failed to load Campaign details");
      }
    } catch (err) {
      setError("Error fetching Campaign details");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (id) {
      //   console.log("📌 ok");
      fetchDetailsCampaign(); // Gọi hàm lấy chi tiết khi id thay đổi
    } else {
      //   console.log("📌 bỏ qua id vì rỗbg");
    }
  }, [id]);

  return {
    CampaignData,
    error,
    loading,
    refetch: fetchDetailsCampaign,
  };
};

export default useOneCampaignData;
