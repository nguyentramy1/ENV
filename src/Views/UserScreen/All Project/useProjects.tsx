import { useEffect, useState } from "react";
import { apiService } from "../../../AxiosConfig/apiService";

interface Project {
  id: string;
  title: string; // Tiêu đề
  logo: string; // Logo
  startDate: string; // Ngày bắt đầu
  endDate: string; // Ngày kết thúc
  address: string; // Địa chỉ
}

const PAGE_SIZE = 12; // Số lượng dự án trên mỗi trang

const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]); // Danh sách dự án
  const [loading, setLoading] = useState(true); // Trạng thái đang tải
  const [error, setError] = useState<string | null>(null); // Lỗi nếu có

  const fetchAllProjects = async (
    pageIndex?: number, // Tham số tùy chọn
    pageSize?: number // Tham số tùy chọn
  ) => {
    setLoading(true); // Bắt đầu tải
    try {
      const response = await apiService.getActiveProjects({
        pageIndex: pageIndex || undefined, // Nếu không truyền thì để undefined
        pageSize: pageSize || undefined, // Nếu không truyền thì để undefined
      });

      if (response.data && response.data.items) {
        setProjects(response.data.items); // Cập nhật danh sách dự án
      }
    } catch {
      setError("Không thể tải danh sách dự án."); // Thông báo lỗi
    } finally {
      setLoading(false); // Kết thúc tải
    }
  };

  useEffect(() => {
    fetchAllProjects(); // Gọi hàm không truyền tham số khi mount
  }, []);

  return {
    projects, // Danh sách dự án
    loading, // Trạng thái tải
    error, // Lỗi
    refetch: fetchAllProjects, // Hàm làm mới dữ liệu với tham số tùy chọn
  };
};

export default useProjects;
