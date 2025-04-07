import { useState, useEffect, useCallback } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";

// Kiểu dữ liệu cho từng media item
export interface ProjectMedia {
  id: string;
  reportFiles: string[];
  reportTitle: string;
  description: string;
  projectId: string;
  projectTitle: string;
}

// Interface cho response của hook
interface UseReportDetailResponse {
  data: ProjectMedia | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

const useReportDetail = (id: string | undefined): UseReportDetailResponse => {
  const [data, setData] = useState<ProjectMedia | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchReportDetail = useCallback(async () => {
    // Kiểm tra nếu id không hợp lệ
    if (!id) {
      setError(new Error("ID báo cáo là bắt buộc"));
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await apiService.getOneProjectMedia(id);
      setData(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err
          : new Error("Đã xảy ra lỗi khi lấy chi tiết báo cáo")
      );
    } finally {
      setLoading(false);
    }
  }, [id]); // Thêm id vào dependency của useCallback

  // Gọi API khi component mount hoặc khi id thay đổi
  useEffect(() => {
    fetchReportDetail();
  }, [fetchReportDetail]); // Phụ thuộc vào fetchReportDetail

  // Hàm refetch để gọi lại API khi cần
  const refetch = () => {
    fetchReportDetail();
  };

  return { data, loading, error, refetch };
};

export default useReportDetail;
