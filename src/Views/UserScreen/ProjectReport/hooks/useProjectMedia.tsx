import { useState, useEffect } from "react";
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

interface PaginationParams {
  pageIndex?: number;
  pageSize?: number;
}

const useProjectMedia = () => {
  const [data, setData] = useState<ProjectMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);

  const fetchProjectMedia = async (params?: PaginationParams) => {
    setLoading(true);
    try {
      const response = await apiService.getListProjectMedia({
        pageIndex: params?.pageIndex,
        pageSize: params?.pageSize,
      });

      if (response.data && response.data.items) {
        setData(response.data.items);
        setTotal(response.data.totalItems || 0);
      } else {
        setError("Không thể tải dữ liệu báo cáo.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đã xảy ra lỗi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectMedia(); // Gọi khi mount lần đầu
  }, []);

  return {
    data,
    total,
    loading,
    error,
    refetch: fetchProjectMedia, // Có thể truyền pageIndex, pageSize khi gọi
  };
};

export default useProjectMedia;
