import { useEffect, useState } from "react";
import { apiService } from "../../../../AxiosConfig/apiService";

interface Project {
  id: string;
  title: string;
  logo: string;
  startDate: string;
  endDate: string;
  address: string;
  owner?: string;
  duration?: string;
  limitedMember?: number;
  description?: string;
}

const useProjectDetails = (projectId: string) => {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjectDetails = async () => {
    setLoading(true);
    try {
      const response = await apiService.getProject(projectId);
      if (response.data) {
        setProject(response.data);
      } else {
        setError("No found project details");
      }
    } catch {
      setError("Can't loading project details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) {
      fetchProjectDetails();
    } else {
      setLoading(false);
      setError("Thiếu ID dự án.");
    }
  }, [projectId]);

  return { project, loading, error, refetch: fetchProjectDetails };
};

export default useProjectDetails;
