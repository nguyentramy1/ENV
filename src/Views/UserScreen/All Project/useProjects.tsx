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



const PAGE_SIZE = 8;

const useProjects = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchProjects = async (pageIndex: number) => {
        setLoading(true);
        try {
            const response = await apiService.getListProject({
                pageIndex,
                pageSize: PAGE_SIZE,
            });
            if (response.data && response.data.items) {
                setProjects(response.data.items);
                setTotalPages(response.data.totalPages || 1);
            } else {
                setError("Không có dữ liệu dự án.");
            }
        } catch {
            setError("Không thể tải danh sách dự án.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects(currentPage);
    }, [currentPage]);

    return {
        projects,
        loading,
        error,
        currentPage,
        totalPages,
        setCurrentPage,
        refetch: () => fetchProjects(currentPage),
    };
};

export default useProjects;
