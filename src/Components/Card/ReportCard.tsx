import React from "react";
import "./ReportCard.scss";

interface ReportProps {
  reportTitle: string;
  description: string;
  reportFiles: string[];
}

const ReportCard: React.FC<ReportProps> = ({
  reportTitle,
  description,
  reportFiles,
}) => {
  return (
    <div className="report-card">
      <h3 className="report-title">ReportTitle: {reportTitle}</h3>
      <p className="report-description">Description: {description}</p>
      {reportFiles.length > 0 ? (
        <a
          href={reportFiles[0]}
          target="_blank"
          rel="noopener noreferrer"
          className="report-link"
        >
          Xem báo cáo
        </a>
      ) : (
        <p className="no-report">Không có file báo cáo</p>
      )}
    </div>
  );
};

export default ReportCard;
