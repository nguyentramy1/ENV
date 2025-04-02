import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Card from "../../../Components/Card/Card";
import Input from "../../../Components/Input/Input";
import useProjects from "./useProjects";
import Pagination from "../../../Components/Pagination/Pagination";
import "./ProjectPage.scss";
import { useAppDispatch, useAppSelector } from "../../../store";
import { noticeActions } from "../../../Reduxs/Notification/Notification";

const PAGE_SIZE = 12; // Số lượng dự án trên mỗi trang

const ProjectPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { projects, loading, error, refetch } = useProjects();
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Lọc dự án theo tiêu chí tìm kiếm
  const filteredProjects = projects.filter((project) => {
    const projectStartDate = project.startDate;
    const projectEndDate = project.endDate;
    const filterStart = startDate ? startDate : null;
    const filterEnd = endDate ? endDate : null;

    const isTitleMatch = project.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const isStartDateMatch = filterStart
      ? projectStartDate && projectStartDate >= filterStart
      : true;
    const isEndDateMatch = filterEnd
      ? projectEndDate && projectEndDate <= filterEnd
      : true;

    return isTitleMatch && isStartDateMatch && isEndDateMatch;
  });

  // Tính toán dữ liệu cho trang hiện tại
  const totalPages = Math.ceil(filteredProjects.length / PAGE_SIZE);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedProjects = filteredProjects.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );
  const isShowNoticeError = useAppSelector(
    (state) => state.noticeStore.isShowNotice
  );
  const isShowNoticeSuccess = useAppSelector(
    (state) => state.noticeStore.isShowNoticeSuccess
  );
  const handleCloseNotice = () => {
    dispatch(noticeActions.setIsShowNotice(false));
    dispatch(noticeActions.setIsShowNoticeSuccess(false));
  };

  useEffect(() => {
    if (isShowNoticeError || isShowNoticeSuccess) {
      setTimeout(() => {
        handleCloseNotice();
      }, 3000);
    }
  }, [isShowNoticeError, isShowNoticeSuccess]);
  return (
    <div className="project-page">
      <div className="project-header">
        <h2>All Projects</h2>

        {/* Thanh tìm kiếm */}
        <div className="search-bar">
          <Input
            placeHolder="Search"
            value={searchTerm}
            onChange={setSearchTerm}
            type="text"
          />
        </div>

        {/* Bộ lọc ngày */}
        <div className="filters">
          <Input
            onChange={setStartDate}
            placeHolder="Start Date"
            value={startDate}
            type="date"
          />
          <Input
            onChange={setEndDate}
            placeHolder="End Date"
            value={endDate}
            type="date"
          />
        </div>
      </div>

      {/* Hiển thị danh sách dự án */}
      {loading && <p>Loading project list...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <section className="all-projects">
          <div className="project-grid">
            {paginatedProjects.map((project) => (
              <Card
                key={project.id}
                project={project}
                onClick={() =>
                  navigate(`/ProjectDetails/${project.id}`, {
                    state: { project },
                  })
                }
              />
            ))}
          </div>

          {/* Phân trang */}
          <Pagination
            totalData={filteredProjects.length} // Tổng số dự án sau khi lọc
            AmountDataPerPage={PAGE_SIZE} // Số dự án trên mỗi trang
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
