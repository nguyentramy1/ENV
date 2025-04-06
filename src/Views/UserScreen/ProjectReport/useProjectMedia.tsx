import { useState, useEffect } from "react";
import { apiService } from "../../../AxiosConfig/apiService";

// Định nghĩa kiểu cho dữ liệu báo cáo
export interface ProjectMedia {
  id: string;
  reportFiles: string[]; // Đảm bảo reportFiles là mảng string
  reportTitle: string;
  description: string;
  projectId: string;
}

interface PaginationParams {
  pageIndex: number;
  pageSize: number;
}

// Định nghĩa kiểu cho phản hồi API
interface ApiResponse {
  items: ProjectMedia[]; // Dựa trên cấu trúc API thực tế
  totalItems: number; // Dựa trên cấu trúc API thực tế
}

const useProjectMedia = ({ pageIndex, pageSize }: PaginationParams) => {
  const [data, setData] = useState<ProjectMedia[]>([]); // Sử dụng ProjectMedia thay vì Report
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProjectMedia = async () => {
    try {
      setLoading(true);
      // Sử dụng apiService.getListProjectMedia để gọi API
      const response = await apiService.getListProjectMedia({
        pageIndex,
        pageSize,
      });

      // Kiểm tra dữ liệu trả về
      if (response && response.data) {
        const apiData = response.data as ApiResponse; // Ép kiểu dữ liệu trả về
        setData(apiData.items || []); // Sử dụng items thay vì data
        setTotal(apiData.totalItems || 0); // Sử dụng totalItems thay vì total
      } else {
        setError("Không thể tải dữ liệu từ API");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đã xảy ra lỗi");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectMedia();
  }, [pageIndex, pageSize]);

  return { data, total, loading, error, refetch: fetchProjectMedia };
};

export default useProjectMedia;
