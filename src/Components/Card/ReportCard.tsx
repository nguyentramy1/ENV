import React, { useState } from "react";
import "./ReportCard.scss";
import defaultImage from "../../Views/UserScreen/img/Group 2411.svg";

interface ReportProps {
  reportTitle: string;
  description: string;
  reportFiles: string[];
  projectId?: string;
  projectTitle: string;
  onClick?: () => void;
}

const getDriveThumbnail = (url?: string) => {
  if (!url) return "https://via.placeholder.com/200";
  if (url.includes("drive.google.com")) {
    const id = url.match(/id=([^&]+)/)?.[1];
    return id
      ? `https://drive.google.com/thumbnail?id=${id}`
      : "https://via.placeholder.com/200";
  }
  return url;
};

const ReportCard: React.FC<ReportProps> = ({
  reportTitle,
  description,
  reportFiles,
  projectTitle,
  onClick,
}) => {
  const [imgError, setImgError] = useState(false);
  const thumbnailUrl = getDriveThumbnail(reportFiles?.[0]);

  return (
    <div className="report-card" onClick={onClick}>
      <div className="image-placeholder">
        {imgError ? (
          <img src={defaultImage} alt="default" />
        ) : (
          <img
            src={thumbnailUrl}
            alt="report"
            onError={() => setImgError(true)}
          />
        )}
      </div>

      <h3 className="report-title">
        ReportTitle: {reportTitle || "Not found"}
      </h3>
      <h4 className="project-title">
        ProjectTitle: {projectTitle || "Not found"}
      </h4>
      <p className="report-description">
        Description: {description || "Not found"}
      </p>

      {reportFiles.length > 0 ? (
        <a
          href={reportFiles[0]}
          target="_blank"
          rel="noopener noreferrer"
          className="report-link"
        >
          📄 Xem báo cáo
        </a>
      ) : (
        <p className="no-report">Không có file báo cáo</p>
      )}
    </div>
  );
};

export default ReportCard;
