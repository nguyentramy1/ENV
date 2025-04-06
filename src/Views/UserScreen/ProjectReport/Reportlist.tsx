import React from "react";
import useProjectMedia from "./useProjectMedia"; // Điều chỉnh đường dẫn import
import ReportCard from "../../../Components/Card/ReportCard";
import "./Reportlist.scss";

const Reportlist: React.FC = () => {
  const pageSize = 8; // Điều chỉnh theo nhu cầu
  const [pageIndex, setPageIndex] = React.useState(1);

  const { data, loading, error, total, refetch } = useProjectMedia({
    pageIndex,
    pageSize,
  });

  if (loading) {
    return <div className="report-list">Đang tải...</div>;
  }

  if (error) {
    return <div className="report-list">Lỗi: {error}</div>;
  }

  return (
    <div className="report-list">
      <h2 className="report-list-title">Project results</h2>
      <div className="report-grid">
        {data.map((report) => (
          <ReportCard
            key={report.id}
            reportTitle={report.reportTitle}
            description={report.description}
            reportFiles={report.reportFiles || []}
          />
        ))}
      </div>
      {/* Điều khiển phân trang */}
      {total > pageSize && (
        <div className="pagination">
          <button
            disabled={pageIndex === 1}
            onClick={() => setPageIndex(pageIndex - 1)}
          >
            Trước
          </button>
          <span>
            Trang {pageIndex} / {Math.ceil(total / pageSize)}
          </span>
          <button
            disabled={pageIndex >= Math.ceil(total / pageSize)}
            onClick={() => setPageIndex(pageIndex + 1)}
          >
            Tiếp
          </button>
        </div>
      )}
    </div>
  );
};

export default Reportlist;
