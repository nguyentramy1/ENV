import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Banner from "../img/Green Creative Save Our Earth Banner.png";
import Card from "../../../Components/Card/Card";
import Input from "../../../Components/Input/Input";
import useProjects from "./useProjects";
import Pagination from "../../../Components/Pagination/Pagination"; // Import Pagination
import "./ProjectPage.scss";

interface Project {
    id: string;
    title: string;
    logo: string;
    description: string;
    campaignTitle: string;
    duration: string;
    startDate: string;
    endDate: string;
    address: string;
}

const PAGE_SIZE = 8; // Số lượng dự án trên mỗi trang

const ProjectPage = () => {
    const navigate = useNavigate();
    const { projects, loading, error, currentPage, totalPages, setCurrentPage, refetch } = useProjects();
    const [searchTerm, setSearchTerm] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    // Lọc dự án theo tiêu chí tìm kiếm
    const filteredProjects = projects.filter((project) => {
        const projectStartDate = (project.startDate);
        const projectEndDate = (project.endDate);
        const filterStart = startDate ? (startDate) : null;
        const filterEnd = endDate ? (endDate) : null;

        const isTitleMatch = project.title.toLowerCase().includes(searchTerm.toLowerCase());
        const isStartDateMatch = filterStart ? projectStartDate && projectStartDate >= filterStart : true;
        const isEndDateMatch = filterEnd ? projectEndDate && projectEndDate <= filterEnd : true;

        return isTitleMatch && isStartDateMatch && isEndDateMatch;
    });


    return (
        <div className="project-page">
            <div className="project-header">
                <h2>All Projects</h2>
                <div className="search-bar">
                    <Input placeHolder="Search" value={searchTerm} onChange={setSearchTerm} type="text" />
                </div>

                {/* Thanh tìm kiếm & bộ lọc */}
                <div className="filters">
                    <Input onChange={setStartDate} placeHolder="Start Date" value={startDate} type="date" />
                    <Input onChange={setEndDate} placeHolder="End Date" value={endDate} type="date" />
                </div>
            </div>

            {/* Hiển thị danh sách dự án */}
            {loading && <p>Đang tải danh sách dự án...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && !error && (
                <section className="all-projects">
                    <div className="project-grid">
                        {filteredProjects.map((project) => (
                            <Card
                                key={project.id}
                                project={project}
                                onClick={() => navigate(`/ProjectDetails/${project.id}`)}
                            />
                        ))}
                    </div>

                    {/* Phân trang */}
                    <Pagination
                        totalData={filteredProjects.length}
                        AmountDataPerPage={PAGE_SIZE}
                        currentPageIndex={currentPage}
                        onPageChange={setCurrentPage}
                        refresh={refetch}
                    />
                </section>
            )}
        </div>
    );
};

export default ProjectPage;
