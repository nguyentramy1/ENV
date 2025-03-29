import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";

interface Project {
  id: string;
  title: string;
  logo: string;
  startDate?: string;
  endDate?: string;
  address?: string;
  campaignTitle?: string;
  status: number | string;
}

const PAGE_SIZE = 12;

const useParticipatedProjects = (userId: string) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);

  console.log("Fetching participated projects for userId:", userId);

  const fetchParticipatedProjects = async (pageIndex = 1) => {
    setLoading(true);
    try {
      const response = await apiService.getParticipatedProjectsByUser(
        userId,
        pageIndex,
        PAGE_SIZE
      );
      console.log("API Response:", response);
      console.log("API Data:", response.data); // Log dữ liệu trả về
      if (response.data) {
        setProjects(response.data.items || []);
        setTotalPages(response.data.totalPages || 1);
      }
    } catch (error) {
      console.error("Error fetching participated projects:", error);
      setError("Không thể tải danh sách dự án.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchParticipatedProjects();
  }, [userId]);

  return {
    projects,
    loading,
    error,
    totalPages,
    refetch: fetchParticipatedProjects,
  };
};

export default useParticipatedProjects;
