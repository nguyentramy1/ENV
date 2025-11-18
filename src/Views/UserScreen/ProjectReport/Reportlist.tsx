import React, { useState, useEffect } from "react";
import useProjectMedia from "./hooks/useProjectMedia";
import ReportCard from "../../../Components/Card/ReportCard";
import Pagination from "../../../Components/Pagination/Pagination";
import { useNavigate, useParams } from "react-router-dom";
import "./Reportlist.scss";

const pageSize = 8;

const Reportlist: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const { data: allReports, loading, error, refetch } = useProjectMedia();

  const totalPages = Math.ceil(allReports.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedReports = allReports.slice(startIndex, startIndex + pageSize);
  const navigate = useNavigate();

  const { ProjectId } = useParams();

  const handleCardClick = (id: string) => {
    navigate(`/ProjectResult/${id}`);
  };

  useEffect(() => {
    refetch(); // Chỉ cần gọi 1 lần để load toàn bộ dữ liệu
  }, []);

  if (loading) {
    return <div className="report-list">Loading...</div>;
  }

  if (error) {
    return <div className="report-list">Lỗi: {error}</div>;
  }

  return (
    <div className="report-list">
      <h2 className="report-list-title">Project results</h2>

      <div className="report-grid">
        {paginatedReports.map((report) => (
          <ReportCard
            key={report.id}
            reportTitle={report.reportTitle}
            projectId={report.projectId}
            projectTitle={report.projectTitle}
            description={report.description}
            reportFiles={report.reportFiles || []}
            onClick={() => handleCardClick(report.id)}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination
          totalData={allReports.length}
          AmountDataPerPage={pageSize}
          currentPageIndex={currentPage}
          onPageChange={setCurrentPage}
          refresh={() => refetch()}
        />
      )}
    </div>
  );
};

export default Reportlist;
