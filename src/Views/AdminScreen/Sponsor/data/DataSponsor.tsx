// useOneSponsorData (giữ nguyên nhưng bổ sung loading để kiểm soát tốt hơn)
import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";
import { setTokenHeader } from "../../../../AxiosConfig/axiosConfig";
import { apiResponse, Sponsor } from "../../../../AxiosConfig/DataType";
import { loadingActions } from "../../../../Reduxs/LoadingSlice";
import { useAppDispatch } from "../../../../store";

const useOneSponsorData = (id: string) => {
  const dispatch = useAppDispatch();
  const [SponsorData, setSponsorData] = useState<Sponsor | null>(null); // Thêm null để tránh undefined
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false); // Thêm trạng thái loading

  const fetchDetailsSponsor = async () => {
    if (!id) return; // Bỏ qua nếu id rỗng
    dispatch(loadingActions.setloading(true));
    try {
      setTokenHeader(sessionStorage.getItem("token"));
      const response = (await apiService.getSponsor(
        id
      )) as unknown as apiResponse<Sponsor>;
      if (response?.statusCode && response.data) {
        setSponsorData(response.data);
      } else {
        throw new Error(response?.message || "Failed to load Sponsor ");
      }
    } catch (err) {
      setError("Error fetching Sponsor ");
    } finally {
      setLoading(false);
      dispatch(loadingActions.setloading(false));
    }
  };

  useEffect(() => {
    if (id) {
      fetchDetailsSponsor();
    } else {
      setSponsorData(null); // Reset nếu id rỗng
    }
  }, [id]);

  return {
    SponsorData,
    error,
    loading, // Trả thêm loading để component biết khi nào dữ liệu đang tải
    refetch: fetchDetailsSponsor,
  };
};

export default useOneSponsorData;
