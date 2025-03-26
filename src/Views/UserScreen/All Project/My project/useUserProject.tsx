import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";

interface Project {
  id: string;
  title: string;
  logo: string;
  startDate?: string;
  endDate?: string;
  address?: string;
  campaign?: string;
  status: string;
}

const PAGE_SIZE = 12;

const useUserProjects = (userId: string) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);

  console.log("Fetching projects for userId:", userId);
  const fetchUserProjects = async (pageIndex = 1) => {
    setLoading(true);
    try {
      const response = await apiService.getProjectsByUser(
        userId,
        pageIndex,
        PAGE_SIZE
      );
      console.log("API Response:", response);
      console.log("API Response:", response.data); // Log dữ liệu trả về
      if (response.data) {
        setProjects(response.data.items);
        setTotalPages(response.data.totalPages || 1);
      }
    } catch {
      setError("Không thể tải danh sách dự án.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchUserProjects();
  }, [userId]);

  return { projects, loading, error, totalPages, refetch: fetchUserProjects };
};

export default useUserProjects;
