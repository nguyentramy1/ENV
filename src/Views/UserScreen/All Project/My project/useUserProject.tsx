import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";

interface Project {
  id: string;
  title: string; // Tiêu đề dự án
  logo: string; // Logo dự án
  startDate?: string; // Ngày bắt đầu (tùy chọn)
  endDate?: string; // Ngày kết thúc (tùy chọn)
  address?: string; // Địa chỉ (tùy chọn)
  campaign?: string; // Chiến dịch (tùy chọn)
  status: string; // Trạng thái dự án
}

const PAGE_SIZE = 12; // Số lượng dự án mỗi trang

const useUserProjects = (
  userId: string,
  pagesize?: number,
  pageindex?: number
) => {
  const [projects, setProjects] = useState<Project[]>([]); // Danh sách dự án
  const [loading, setLoading] = useState(true); // Trạng thái đang tải
  const [error, setError] = useState<string | null>(null); // Lỗi nếu có
  const [totalPages, setTotalPages] = useState(1); // Tổng số trang

  const fetchUserProjects = async (
    pageIndex?: number, // Trang hiện tại (tùy chọn)
    pageSize?: number // Số phần tử mỗi trang (tùy chọn)
  ) => {
    setLoading(true); // Bắt đầu tải
    try {
      const response = await apiService.getProjectsByUser(
        userId,
        pageIndex || undefined,
        pageSize || undefined
      );

      if (response.data && response.data.items) {
        setProjects(response.data.items); // Cập nhật danh sách dự án
        setTotalPages(response.data.totalPages || 1); // Cập nhật tổng số trang
      }
    } catch (err) {
      setError("Không thể tải danh sách dự án."); // Ghi nhận lỗi
    } finally {
      setLoading(false); // Kết thúc tải
    }
  };

  // Gọi dữ liệu ngay khi component mount lần đầu
  useEffect(() => {
    if (userId) {
      fetchUserProjects(
        pageindex, // Có thể là undefined
        pagesize // Có thể là undefined
      ); // Gọi với pageIndex = 1 và pageSize mặc định
    }
  }, [userId, pageindex, pagesize]); // Chỉ chạy khi userId thay đổi, nhưng vẫn chạy lần đầu nếu userId có giá trị

  return {
    projects, // Danh sách dự án
    loading, // Trạng thái tải
    error, // Thông báo lỗi nếu có
    totalPages, // Tổng số trang
    refetch: fetchUserProjects, // Hàm tải lại (có thể truyền tham số mới)
  };
};

export default useUserProjects;
