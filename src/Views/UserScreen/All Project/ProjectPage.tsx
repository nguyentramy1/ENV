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
  const [searchTerm, setSearchTerm] = useState(""); // Từ khóa tìm kiếm
  const [startDate, setStartDate] = useState(""); // Ngày bắt đầu lọc
  const [endDate, setEndDate] = useState(""); // Ngày kết thúc lọc
  const [currentPage, setCurrentPage] = useState(1); // Trang hiện tại

  // Lọc dự án theo tiêu chí tìm kiếm
  const filteredProjects = projects.filter((project) => {
    const projectStartDate = project.startDate;
    const projectEndDate = project.endDate;
    const filterStart = startDate ? startDate : null;
    const filterEnd = endDate ? endDate : null;

    const isTitleMatch = project.title
      .toLowerCase()
      .startsWith(searchTerm.toLowerCase()); // Kiểm tra tiêu đề
    const isStartDateMatch = filterStart
      ? projectStartDate && projectStartDate >= filterStart
      : true; // Kiểm tra ngày bắt đầu
    const isEndDateMatch = filterEnd
      ? projectEndDate && projectEndDate <= filterEnd
      : true; // Kiểm tra ngày kết thúc

    return isTitleMatch && isStartDateMatch && isEndDateMatch;
  });

  // Tính toán dữ liệu phân trang
  const totalPages = Math.ceil(filteredProjects.length / PAGE_SIZE); // Tổng số trang
  const startIndex = (currentPage - 1) * PAGE_SIZE; // Chỉ số bắt đầu
  const paginatedProjects = filteredProjects.slice(
    startIndex,
    startIndex + PAGE_SIZE
  ); // Danh sách dự án cho trang hiện tại

  const isShowNoticeError = useAppSelector(
    (state) => state.noticeStore.isShowNotice
  ); // Trạng thái thông báo lỗi
  const isShowNoticeSuccess = useAppSelector(
    (state) => state.noticeStore.isShowNoticeSuccess
  ); // Trạng thái thông báo thành công

  const handleCloseNotice = () => {
    dispatch(noticeActions.setIsShowNotice(false));
    dispatch(noticeActions.setIsShowNoticeSuccess(false));
  }; // Đóng thông báo

  useEffect(() => {
    if (isShowNoticeError || isShowNoticeSuccess) {
      setTimeout(() => {
        handleCloseNotice();
      }, 3000); // Tự động đóng sau 3 giây
    }
  }, [isShowNoticeError, isShowNoticeSuccess]);

  // Xử lý thay đổi trang
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    refetch(newPage, PAGE_SIZE); // Gọi lại API với trang mới
  };

  return (
    <div className="project-page">
      <div className="project-header">
        <h2>All projects</h2>

        {/* Thanh tìm kiếm */}
        <div className="search-bar">
          <Input
            placeHolder="Tìm kiếm"
            value={searchTerm}
            onChange={setSearchTerm}
            type="text"
          />
        </div>

        {/* Bộ lọc ngày */}
        <div className="filters">
          <Input
            onChange={setStartDate}
            placeHolder="Ngày Bắt Đầu"
            value={startDate}
            type="date"
          />
          <Input
            onChange={setEndDate}
            placeHolder="Ngày Kết Thúc"
            value={endDate}
            type="date"
          />
        </div>
      </div>

      {/* Hiển thị trạng thái */}
      {loading && <p>Đang tải danh sách dự án...</p>}
      {error && <p className="error">{error}</p>}

      {/* Danh sách dự án */}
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
          {totalPages > 1 && (
            <Pagination
              totalData={filteredProjects.length} // Tổng số dự án sau khi lọc
              AmountDataPerPage={PAGE_SIZE} // Số dự án mỗi trang
              currentPageIndex={currentPage} // Trang hiện tại
              onPageChange={handlePageChange} // Cập nhật trang với gọi API
              refresh={() => refetch()} // Làm mới dữ liệu không tham số
            />
          )}
        </section>
      )}
    </div>
  );
};

export default ProjectPage;
