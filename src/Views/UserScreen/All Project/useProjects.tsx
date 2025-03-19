import { useEffect, useState } from "react";
import { apiService } from "../../../AxiosConfig/apiService";

interface Project {
  id: string;
  title: string;
  logo: string;
  startDate: string;
  endDate: string;
  address: string;
}

const PAGE_SIZE = 12;

const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchAllProjects = async () => {
    setLoading(true);
    try {
      let allProjects: Project[] = [];
      let pageIndex = 1;
      let total = 1;

      do {
        const response = await apiService.getListProject({
          pageIndex,
          pageSize: PAGE_SIZE,
        });

        if (response.data && response.data.items) {
          allProjects = [...allProjects, ...response.data.items];
          total = response.data.totalPages || 1;
        }

        pageIndex++;
      } while (pageIndex <= total);

      setProjects(allProjects);
      setTotalPages(total);
    } catch {
      setError("Không thể tải danh sách dự án.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllProjects();
  }, []);

  return {
    projects,
    loading,
    error,
    totalPages,
    refetch: fetchAllProjects,
  };
};

export default useProjects;
